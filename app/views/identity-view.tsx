"use client";

import Image from "next/image";
import { ArrowLink, PageEyebrow, SectionIntro } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const english = {
  eyebrow: "Identity center / Build 02",
  title: "The system behind the signal.",
  lede:
    "QIDMU’s identity joins exact language, disciplined contrast, and the meeting point between material memory and computational precision.",
  status: "Working identity system",
  statusBody:
    "The core assets are stable enough to build with. Vector refinement, legal clearance, and final production exports remain launch gates.",
  markKicker: "Signature system",
  markTitle: "One name. Three operating scales.",
  markBody:
    "The Latin wordmark carries recognition. The Ugaritic form records the origin. The first sign becomes the compact monogram.",
  wordmark: "Primary wordmark",
  seal: "Origin seal",
  monogram: "Monogram",
  sealNote:
    "The seal is a contemporary brand use of real Ugaritic characters. It is not presented as an ancient QIDMU logo.",
  paletteKicker: "Material + signal",
  paletteTitle: "Four colors, each with a job.",
  colors: [
    {
      name: "Obsidian",
      hex: "#08090B",
      use: "Depth · structure · authority",
      className: "obsidian",
    },
    {
      name: "Limestone",
      hex: "#F1EFE8",
      use: "Clarity · space · reading",
      className: "limestone",
    },
    {
      name: "Signal",
      hex: "#D9FF43",
      use: "Direction · state · action",
      className: "signal",
    },
    {
      name: "Clay",
      hex: "#A74C2A",
      use: "Origin · material · warmth",
      className: "clay",
    },
  ],
  imageKicker: "Image language",
  imageTitle: "Material memory. Computational light.",
  imageBody:
    "The first two images establish the primary visual world. They carry more than decoration: each stages a transition from buried material to an operating future.",
  genesis: "Genesis / The creation point",
  genesisBody:
    "Obsidian structure at the first signal of light. Used as the company’s opening image.",
  origin: "Origin / Language becomes system",
  originBody:
    "Clay impressions move into black glass and a field of computation. Used as the origin image.",
  imageRules: [
    "Prefer one impossible-but-precise idea over a busy collage.",
    "Treat clay, limestone, and obsidian as material—not costume.",
    "Use signal green only when it carries direction or state.",
    "Never present generated interpretation as archaeological evidence.",
    "No robots, glowing brains, blue circuit hands, or generic AI spectacle.",
  ],
  typeKicker: "Type + voice",
  typeTitle: "Contemporary first. Origin kept exact.",
  typeBody:
    "Geist carries the operating voice. Noto Sans Ugaritic renders the origin seal. Arabic is written as native expression, not as a decorative translation layer.",
  voice: ["Precise", "Calm", "Accountable", "Generative"],
  voiceRule:
    "No hype. No handoff theater. No intelligence without ownership.",
  next: "Open the living reference",
};

const arabic = {
  eyebrow: "مركز الهوية / النسخة 02",
  title: "النظام خلف الإشارة.",
  lede:
    "تجمع هوية QIDMU بين اللغة الدقيقة والتباين المنضبط ونقطة التقاء الذاكرة المادية بالدقة الحاسوبية.",
  status: "نظام هوية قيد العمل",
  statusBody:
    "الأصول الأساسية مستقرة بما يكفي للبناء. يبقى تنقيح المتجهات والمراجعة القانونية وملفات الإنتاج النهائية بوابات قبل الإطلاق.",
  markKicker: "نظام التوقيع",
  markTitle: "اسم واحد. ثلاثة مقاييس تشغيل.",
  markBody:
    "يحمل الاسم اللاتيني التعرّف، وتسجّل العلامات الأوغاريتية الأصل، وتصبح العلامة الأولى مونوجرامًا مضغوطًا.",
  wordmark: "الاسم الأساسي",
  seal: "ختم الأصل",
  monogram: "المونوجرام",
  sealNote:
    "الختم استخدام معاصر لمحارف أوغاريتية حقيقية داخل البراند، ولا نقدّمه كشعار تاريخي قديم لـ QIDMU.",
  paletteKicker: "مادة + إشارة",
  paletteTitle: "أربعة ألوان، لكل منها وظيفة.",
  colors: [
    {
      name: "Obsidian",
      hex: "#08090B",
      use: "عمق · بنية · سلطة",
      className: "obsidian",
    },
    {
      name: "Limestone",
      hex: "#F1EFE8",
      use: "وضوح · مساحة · قراءة",
      className: "limestone",
    },
    {
      name: "Signal",
      hex: "#D9FF43",
      use: "اتجاه · حالة · فعل",
      className: "signal",
    },
    {
      name: "Clay",
      hex: "#A74C2A",
      use: "أصل · مادة · دفء",
      className: "clay",
    },
  ],
  imageKicker: "لغة الصورة",
  imageTitle: "ذاكرة مادية. ضوء حاسوبي.",
  imageBody:
    "تؤسس الصورتان الأوليان العالم البصري الأساسي. لا تعملان كزينة؛ كل منهما يصوغ انتقالًا من مادة مدفونة إلى مستقبل يعمل.",
  genesis: "Genesis / نقطة الخلق",
  genesisBody:
    "بنية سبجية عند أول إشارة ضوء. تُستخدم كصورة افتتاح الشركة.",
  origin: "Origin / اللغة تصبح نظامًا",
  originBody:
    "تنتقل الآثار الطينية إلى زجاج أسود وحقل حاسوبي. تُستخدم كصورة الأصل.",
  imageRules: [
    "فكرة واحدة مستحيلة ودقيقة أفضل من كولاج مزدحم.",
    "نتعامل مع الطين والحجر والسبج كمادة، لا كتنكّر تاريخي.",
    "لا يظهر الأخضر الإشاري إلا عندما يحمل اتجاهًا أو حالة.",
    "لا نقدّم التأويل المولّد كأنه دليل أثري.",
    "لا روبوتات ولا أدمغة مضيئة ولا أيدٍ زرقاء إلكترونية ولا استعراض AI معتاد.",
  ],
  typeKicker: "الخط + الصوت",
  typeTitle: "معاصر أولًا. والأصل يبقى دقيقًا.",
  typeBody:
    "يحمل Geist صوت التشغيل، ويعرض Noto Sans Ugaritic ختم الأصل. أما العربية فتُكتب كتعبير أصيل، لا كطبقة ترجمة زخرفية.",
  voice: ["دقيق", "هادئ", "مسؤول", "مولّد"],
  voiceRule: "بلا تهويل. بلا مسرح تسليم. بلا ذكاء من دون مسؤولية.",
  next: "افتح المرجع الحي",
};

export function IdentityView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <div className={`route-page identity-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="identity-hero">
        <PageEyebrow index="04">{copy.eyebrow}</PageEyebrow>
        <div className="identity-hero-lockup">
          <h1>QIDMU</h1>
          <span className="ugaritic">𐎖𐎄𐎎</span>
        </div>
        <p className="page-lede">{copy.lede}</p>
        <div className="identity-status">
          <span className="status-pulse" />
          <div>
            <strong>{copy.status}</strong>
            <p>{copy.statusBody}</p>
          </div>
        </div>
      </header>

      <section className="content-section mark-section">
        <SectionIntro
          kicker={copy.markKicker}
          title={copy.markTitle}
          body={copy.markBody}
        />
        <div className="mark-grid">
          <article className="wordmark-panel">
            <span>{copy.wordmark}</span>
            <strong>QIDMU</strong>
          </article>
          <article className="seal-panel">
            <span>{copy.seal}</span>
            <div className="vector-mark-display">
              <Image
                src="/brand/qidmu-origin-seal-signal.svg"
                alt="QIDMU Ugaritic Q-D-M origin seal"
                width={1200}
                height={380}
                unoptimized
              />
            </div>
          </article>
          <article className="monogram-panel">
            <span>{copy.monogram}</span>
            <div className="vector-mark-display monogram-vector">
              <Image
                src="/brand/qidmu-monogram-signal.svg"
                alt="QIDMU Ugaritic Q monogram"
                width={500}
                height={500}
                unoptimized
              />
            </div>
          </article>
        </div>
        <p className="identity-caution">{copy.sealNote}</p>
      </section>

      <section className="content-section palette-section">
        <SectionIntro
          kicker={copy.paletteKicker}
          title={copy.paletteTitle}
        />
        <div className="palette-grid">
          {copy.colors.map((color) => (
            <article className={`color-card ${color.className}`} key={color.hex}>
              <div className="color-surface" />
              <span>{color.name}</span>
              <strong>{color.hex}</strong>
              <p>{color.use}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section image-language-section">
        <SectionIntro
          kicker={copy.imageKicker}
          title={copy.imageTitle}
          body={copy.imageBody}
        />
        <div className="identity-image-grid">
          <figure>
            <div>
              <Image
                src="/images/qidmu-genesis.png"
                alt={
                  language === "ar"
                    ? "الصورة التأسيسية لـ QIDMU: بنية سبجية عند الفجر"
                    : "QIDMU genesis artwork: an obsidian structure at dawn"
                }
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <figcaption>
              <strong>{copy.genesis}</strong>
              <p>{copy.genesisBody}</p>
            </figcaption>
          </figure>
          <figure>
            <div>
              <Image
                src="/images/qidmu-origin.png"
                alt={
                  language === "ar"
                    ? "صورة أصل QIDMU: انتقال من الطين إلى الضوء الحاسوبي"
                    : "QIDMU origin artwork: a transition from clay into computational light"
                }
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <figcaption>
              <strong>{copy.origin}</strong>
              <p>{copy.originBody}</p>
            </figcaption>
          </figure>
        </div>
        <ol className="image-rule-list">
          {copy.imageRules.map((rule, index) => (
            <li key={rule}>
              <span>0{index + 1}</span>
              <p>{rule}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section type-voice-section">
        <SectionIntro
          kicker={copy.typeKicker}
          title={copy.typeTitle}
          body={copy.typeBody}
        />
        <div className="type-voice-grid">
          <article className="type-specimen">
            <span>LATIN / GEIST</span>
            <strong>Ag 01</strong>
            <p>Ahead, made real.</p>
          </article>
          <article className="type-specimen origin-specimen">
            <span>UGARITIC / NOTO SANS</span>
            <strong className="ugaritic">𐎖𐎄𐎎</strong>
            <p>Q — D — M</p>
          </article>
          <article className="type-specimen arabic-specimen">
            <span>ARABIC / SYSTEM SANS</span>
            <strong>قِدْمو</strong>
            <p>نصنع ما يأتي، الآن.</p>
          </article>
          <article className="voice-specimen">
            <span>VOICE</span>
            <div>
              {copy.voice.map((word) => (
                <strong key={word}>{word}</strong>
              ))}
            </div>
            <blockquote>{copy.voiceRule}</blockquote>
          </article>
        </div>
        <div className="section-next-link">
          <ArrowLink href="/docs">{copy.next}</ArrowLink>
        </div>
      </section>
    </div>
  );
}
