import {
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = dirname(scriptDirectory);
const fontPath = join(
  projectDirectory,
  "public",
  "fonts",
  "NotoSansUgaritic-Regular.ttf",
);
const outputDirectory = join(projectDirectory, "public", "brand");
const font = readFileSync(fontPath);

const readUInt16 = (offset) => font.readUInt16BE(offset);
const readInt16 = (offset) => font.readInt16BE(offset);
const readUInt32 = (offset) => font.readUInt32BE(offset);

const tables = new Map();
const tableCount = readUInt16(4);

for (let index = 0; index < tableCount; index += 1) {
  const record = 12 + index * 16;
  const tag = font.toString("ascii", record, record + 4);
  tables.set(tag, {
    offset: readUInt32(record + 8),
    length: readUInt32(record + 12),
  });
}

const requireTable = (tag) => {
  const table = tables.get(tag);
  if (!table) throw new Error(`Required TrueType table "${tag}" is missing.`);
  return table;
};

const head = requireTable("head");
const maxp = requireTable("maxp");
const cmap = requireTable("cmap");
const loca = requireTable("loca");
const glyf = requireTable("glyf");
const hhea = requireTable("hhea");
const hmtx = requireTable("hmtx");

const unitsPerEm = readUInt16(head.offset + 18);
const locationFormat = readInt16(head.offset + 50);
const glyphCount = readUInt16(maxp.offset + 4);
const horizontalMetricCount = readUInt16(hhea.offset + 34);

function selectUnicodeCmap() {
  const subtableCount = readUInt16(cmap.offset + 2);
  const candidates = [];

  for (let index = 0; index < subtableCount; index += 1) {
    const record = cmap.offset + 4 + index * 8;
    const platform = readUInt16(record);
    const encoding = readUInt16(record + 2);
    const offset = cmap.offset + readUInt32(record + 4);
    const format = readUInt16(offset);

    if (format === 12 || format === 4) {
      const priority =
        format === 12 && platform === 3 && encoding === 10
          ? 3
          : format === 12
            ? 2
            : 1;
      candidates.push({ offset, format, priority });
    }
  }

  candidates.sort((left, right) => right.priority - left.priority);
  if (!candidates[0]) throw new Error("No supported Unicode cmap found.");
  return candidates[0];
}

const unicodeCmap = selectUnicodeCmap();

function glyphIdForCodePoint(codePoint) {
  if (unicodeCmap.format !== 12) {
    throw new Error("The selected font does not expose a format 12 cmap.");
  }

  const groupCount = readUInt32(unicodeCmap.offset + 12);
  let low = 0;
  let high = groupCount - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const group = unicodeCmap.offset + 16 + middle * 12;
    const start = readUInt32(group);
    const end = readUInt32(group + 4);

    if (codePoint < start) {
      high = middle - 1;
    } else if (codePoint > end) {
      low = middle + 1;
    } else {
      return readUInt32(group + 8) + (codePoint - start);
    }
  }

  throw new Error(`No glyph found for U+${codePoint.toString(16).toUpperCase()}.`);
}

function glyphOffset(glyphId) {
  if (glyphId < 0 || glyphId >= glyphCount) {
    throw new Error(`Glyph ${glyphId} is outside the font glyph range.`);
  }

  return locationFormat === 0
    ? readUInt16(loca.offset + glyphId * 2) * 2
    : readUInt32(loca.offset + glyphId * 4);
}

function advanceWidth(glyphId) {
  const metricIndex = Math.min(glyphId, horizontalMetricCount - 1);
  return readUInt16(hmtx.offset + metricIndex * 4);
}

function contourPath(points) {
  if (!points.length) return "";

  const expanded = [];
  for (let index = 0; index < points.length; index += 1) {
    const point = points[index];
    const next = points[(index + 1) % points.length];
    expanded.push(point);
    if (!point.onCurve && !next.onCurve) {
      expanded.push({
        x: Math.round((point.x + next.x) / 2),
        y: Math.round((point.y + next.y) / 2),
        onCurve: true,
      });
    }
  }

  const firstOnCurve = expanded.findIndex((point) => point.onCurve);
  if (firstOnCurve < 0) throw new Error("Contour has no on-curve start.");

  const ordered = [
    ...expanded.slice(firstOnCurve),
    ...expanded.slice(0, firstOnCurve),
  ];
  const start = ordered[0];
  let path = `M${start.x} ${start.y}`;
  let index = 1;

  while (index <= ordered.length) {
    const point = ordered[index % ordered.length];
    if (point.onCurve) {
      path += `L${point.x} ${point.y}`;
      index += 1;
    } else {
      const next = ordered[(index + 1) % ordered.length];
      if (!next.onCurve) {
        throw new Error("Implicit on-curve point expansion failed.");
      }
      path += `Q${point.x} ${point.y} ${next.x} ${next.y}`;
      index += 2;
    }
  }

  return `${path}Z`;
}

function parseSimpleGlyph(glyphId) {
  const start = glyf.offset + glyphOffset(glyphId);
  const end = glyf.offset + glyphOffset(glyphId + 1);

  if (start === end) {
    return {
      path: "",
      bounds: { xMin: 0, yMin: 0, xMax: 0, yMax: 0 },
      advance: advanceWidth(glyphId),
    };
  }

  const contourCount = readInt16(start);
  if (contourCount < 0) {
    throw new Error(
      `Glyph ${glyphId} is composite; this generator expects simple outlines.`,
    );
  }

  const bounds = {
    xMin: readInt16(start + 2),
    yMin: readInt16(start + 4),
    xMax: readInt16(start + 6),
    yMax: readInt16(start + 8),
  };

  const contourEnds = [];
  let cursor = start + 10;
  for (let index = 0; index < contourCount; index += 1) {
    contourEnds.push(readUInt16(cursor));
    cursor += 2;
  }

  const instructionLength = readUInt16(cursor);
  cursor += 2 + instructionLength;

  const pointCount = contourEnds.at(-1) + 1;
  const flags = [];
  while (flags.length < pointCount) {
    const flag = font[cursor];
    cursor += 1;
    flags.push(flag);
    if (flag & 0x08) {
      const repeat = font[cursor];
      cursor += 1;
      for (let index = 0; index < repeat; index += 1) flags.push(flag);
    }
  }

  const xCoordinates = [];
  let x = 0;
  for (const flag of flags) {
    if (flag & 0x02) {
      const delta = font[cursor];
      cursor += 1;
      x += flag & 0x10 ? delta : -delta;
    } else if (!(flag & 0x10)) {
      x += readInt16(cursor);
      cursor += 2;
    }
    xCoordinates.push(x);
  }

  const yCoordinates = [];
  let y = 0;
  for (const flag of flags) {
    if (flag & 0x04) {
      const delta = font[cursor];
      cursor += 1;
      y += flag & 0x20 ? delta : -delta;
    } else if (!(flag & 0x20)) {
      y += readInt16(cursor);
      cursor += 2;
    }
    yCoordinates.push(y);
  }

  const points = flags.map((flag, index) => ({
    x: xCoordinates[index],
    y: yCoordinates[index],
    onCurve: Boolean(flag & 0x01),
  }));

  const paths = [];
  let contourStart = 0;
  for (const contourEnd of contourEnds) {
    paths.push(contourPath(points.slice(contourStart, contourEnd + 1)));
    contourStart = contourEnd + 1;
  }

  return {
    path: paths.join(""),
    bounds,
    advance: advanceWidth(glyphId),
  };
}

function buildMark(characters, title, fill) {
  const tracking = Math.round(unitsPerEm * 0.08);
  const glyphs = [];
  let cursor = 0;

  for (const character of characters) {
    const glyphId = glyphIdForCodePoint(character.codePointAt(0));
    const glyph = parseSimpleGlyph(glyphId);
    glyphs.push({ ...glyph, x: cursor });
    cursor += glyph.advance + tracking;
  }

  const minX = Math.min(...glyphs.map((glyph) => glyph.x + glyph.bounds.xMin));
  const maxX = Math.max(...glyphs.map((glyph) => glyph.x + glyph.bounds.xMax));
  const minY = Math.min(...glyphs.map((glyph) => glyph.bounds.yMin));
  const maxY = Math.max(...glyphs.map((glyph) => glyph.bounds.yMax));
  const padding = Math.round(unitsPerEm * 0.12);
  const viewBox = [
    minX - padding,
    -maxY - padding,
    maxX - minX + padding * 2,
    maxY - minY + padding * 2,
  ].join(" ");
  const paths = glyphs
    .map(
      (glyph) =>
        `    <path d="${glyph.path}" transform="translate(${glyph.x} 0) scale(1 -1)"/>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-labelledby="title">
  <title id="title">${title}</title>
  <g fill="${fill}">
${paths}
  </g>
</svg>
`;
}

mkdirSync(outputDirectory, { recursive: true });

const assets = [
  {
    name: "qidmu-origin-seal.svg",
    text: "𐎖𐎄𐎎",
    title: "QIDMU origin seal — Ugaritic Q-D-M",
    fill: "#08090B",
  },
  {
    name: "qidmu-origin-seal-reverse.svg",
    text: "𐎖𐎄𐎎",
    title: "QIDMU origin seal — Ugaritic Q-D-M, reverse",
    fill: "#F1EFE8",
  },
  {
    name: "qidmu-origin-seal-signal.svg",
    text: "𐎖𐎄𐎎",
    title: "QIDMU origin seal — Ugaritic Q-D-M, signal",
    fill: "#D9FF43",
  },
  {
    name: "qidmu-monogram.svg",
    text: "𐎖",
    title: "QIDMU monogram — first Ugaritic sign",
    fill: "#08090B",
  },
  {
    name: "qidmu-monogram-reverse.svg",
    text: "𐎖",
    title: "QIDMU monogram — first Ugaritic sign, reverse",
    fill: "#F1EFE8",
  },
  {
    name: "qidmu-monogram-signal.svg",
    text: "𐎖",
    title: "QIDMU monogram — first Ugaritic sign, signal",
    fill: "#D9FF43",
  },
];

for (const asset of assets) {
  writeFileSync(
    join(outputDirectory, asset.name),
    buildMark(asset.text, asset.title, asset.fill),
    "utf8",
  );
}

console.log(
  `Generated ${assets.length} outlined SVG brand assets from ${fontPath}.`,
);
