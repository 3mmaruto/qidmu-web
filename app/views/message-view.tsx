"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowLink, PageEyebrow } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const messageTranslations = [
  {
    code: "AR",
    lang: "ar",
    dir: "rtl" as const,
    text: "لم تُنهِ العلامةُ الصمتَ. بل فتحت طريقًا للفكر كي يسافر.",
  },
  {
    code: "ZH",
    lang: "zh-Hans",
    dir: "ltr" as const,
    text: "这个印记并未终结沉默。它为思想的传播打开了一条路。",
  },
  {
    code: "JA",
    lang: "ja",
    dir: "ltr" as const,
    text: "その印は、沈黙を終わらせたのではない。思考が旅するための道をひらいた。",
  },
  {
    code: "FR",
    lang: "fr",
    dir: "ltr" as const,
    text: "LA MARQUE N’A PAS MIS FIN AU SILENCE. ELLE A OUVERT UNE VOIE POUR QUE LA PENSÉE VOYAGE.",
  },
  {
    code: "DE",
    lang: "de",
    dir: "ltr" as const,
    text: "DAS ZEICHEN BEENDETE NICHT DIE STILLE. ES ÖFFNETE EINEN WEG, AUF DEM GEDANKEN WEITERREISEN.",
  },
  {
    code: "IT",
    lang: "it",
    dir: "ltr" as const,
    text: "IL SEGNO NON POSE FINE AL SILENZIO. APRÌ UNA VIA PERCHÉ IL PENSIERO POTESSE VIAGGIARE.",
  },
  {
    code: "ES",
    lang: "es",
    dir: "ltr" as const,
    text: "LA MARCA NO PUSO FIN AL SILENCIO. ABRIÓ UN CAMINO PARA QUE EL PENSAMIENTO PUDIERA VIAJAR.",
  },
];

const continuumTranslations = [
  {
    code: "EN",
    lang: "en",
    dir: "ltr" as const,
    text: "From signs pressed into clay to intelligence shaped in code, one human impulse endures: to give thought a form that can travel.",
  },
  {
    code: "AR",
    lang: "ar",
    dir: "rtl" as const,
    text: "من علاماتٍ طُبعت في الطين إلى ذكاءٍ يتشكّل في الشيفرة، يبقى دافع إنساني واحد: أن نمنح الفكر شكلًا يستطيع أن يسافر.",
  },
  {
    code: "ZH",
    lang: "zh-Hans",
    dir: "ltr" as const,
    text: "从压印在泥土上的符号，到由代码塑造的智能，一种人类冲动始终延续：赋予思想一种能够远行的形式。",
  },
  {
    code: "JA",
    lang: "ja",
    dir: "ltr" as const,
    text: "粘土に刻まれた記号から、コードで形づくられる知性まで。思考に旅のできるかたちを与えたいという、人間の衝動は続いている。",
  },
  {
    code: "FR",
    lang: "fr",
    dir: "ltr" as const,
    text: "Des signes imprimés dans l’argile à l’intelligence façonnée par le code, une impulsion humaine demeure : donner à la pensée une forme capable de voyager.",
  },
  {
    code: "DE",
    lang: "de",
    dir: "ltr" as const,
    text: "Von Zeichen, die in Ton gedrückt wurden, bis zu Intelligenz, die im Code Gestalt annimmt, bleibt ein menschlicher Impuls bestehen: Gedanken eine Form zu geben, die reisen kann.",
  },
  {
    code: "IT",
    lang: "it",
    dir: "ltr" as const,
    text: "Dai segni impressi nell’argilla all’intelligenza plasmata nel codice, resiste un impulso umano: dare al pensiero una forma capace di viaggiare.",
  },
  {
    code: "ES",
    lang: "es",
    dir: "ltr" as const,
    text: "Desde los signos impresos en arcilla hasta la inteligencia moldeada en código, perdura un impulso humano: dar al pensamiento una forma capaz de viajar.",
  },
];

const sources = [
  {
    index: "S1",
    title: "The alphabets at Ugarit",
    publisher: "French Ministry of Culture / Mission of Ras Shamra–Ugarit",
    href: "https://archeologie.culture.gouv.fr/ougarit/fr/les-alphabets-ougarit",
  },
  {
    index: "S2",
    title: "RS 12.033: a complete Ugaritic abecedary",
    publisher: "French Ministry of Culture / Mission of Ras Shamra–Ugarit",
    href: "https://archeologie.culture.gouv.fr/ougarit/fr/un-abecedaire-la-tablette-rs-12033",
  },
  {
    index: "S3",
    title: "Ugaritic alphabet tablet AO 19992 / RS 10.087",
    publisher: "Musée du Louvre",
    href: "https://collections.louvre.fr/en/ark:/53355/cl010144705",
  },
  {
    index: "S4",
    title: "Unicode 16.0, Chapter 11.2: Ugaritic",
    publisher: "The Unicode Consortium",
    href: "https://unicode.org/versions/Unicode16.0.0/core-spec/chapter-11/",
  },
  {
    index: "S5",
    title: "A Concordance of Ugaritic Words",
    publisher: "Brill",
    href: "https://doi.org/10.1163/ej.9789004153486.i-864",
  },
  {
    index: "S6",
    title: "A Manual of Ugaritic",
    publisher: "Penn State University Press / JSTOR",
    href: "https://www.jstor.org/stable/10.5325/j.ctv1bxh4zp",
  },
];

const english = {
  heroLabel: "Message / The human continuum",
  continuumKicker: "QIDMU / Contemporary interpretation",
  continuumTitle: "One mark · many futures",
  continuumIntro:
    "Thought becomes consequential when it can move beyond its maker. This is QIDMU’s contemporary reading of a human continuum—not an ancient quotation or a claim of direct descent from Ugaritic to modern code.",
  literaryKicker: "A sourced literary moment",
  literaryTitle: "A word of trees. A whisper of stone.",
  digitalNote: "Ugaritic Unicode · normalized digital presentation · not a facsimile",
  literaryContext: "From the Baal Cycle — KTU/CAT 1.3 III 22–25",
  literaryExplanation:
    "This is a mythic literary passage from the Ugaritic Baal Cycle. It is presented as ancient literature—not as a universal proverb, a company slogan, or a QIDMU message.",
  briefSense: "Brief English sense: “A word of trees and a whisper of stone…”",
  boundaryKicker: "A visible boundary",
  boundaryTitle: "History is evidence. Interpretation is a declared choice.",
  verified: "Verified history",
  interpretation: "QIDMU interpretation",
  facts: [
    "Ugaritic is an alphabetic cuneiform script of 30 signs attested at ancient Ugarit / Ras Shamra on the Syrian coast.",
    "The signs were primarily impressed into clay, and Ugaritic was generally read from left to right.",
    "It is one of the earliest extensively documented alphabetic systems. It is not presented here as “the first alphabet.”",
    "The script should not be described as the direct parent of every modern alphabet, and its signs are not pictographic symbols.",
  ],
  interpretations: [
    "QIDMU uses the endurance of written thought as a contemporary frame for work in intelligence and systems.",
    "The company’s name is a modern vocalization of q-d-m, not a claim of one certain ancient pronunciation.",
    "The chamber, light plane, and monumental seal are artistic interpretations, not archaeological reconstructions.",
  ],
  sourcesKicker: "Research record",
  sourcesTitle: "The evidence remains one step away.",
  sourcesBody:
    "Primary cultural, museum, Unicode, lexical, and teaching references are linked directly. Historical statements remain separate from the company’s modern message.",
  nextOrigin: "Read the documented origin",
  nextSystems: "See how QIDMU builds systems",
};

const arabic = {
  heroLabel: "الرسالة / الاستمرارية الإنسانية",
  continuumKicker: "QIDMU / تأويل معاصر",
  continuumTitle: "علامة واحدة · آفاق كثيرة",
  continuumIntro:
    "يصبح الفكر مؤثرًا حين يستطيع أن يتجاوز صاحبه. هذه قراءة QIDMU المعاصرة لاستمرارية إنسانية، وليست اقتباسًا قديمًا أو ادعاءً بخط مباشر من الأوغاريتية إلى الشيفرة الحديثة.",
  literaryKicker: "لحظة أدبية موثّقة",
  literaryTitle: "كلمة الشجر. همس الحجر.",
  digitalNote: "أوغاريتية بترميز Unicode · عرض رقمي مُطبّع · ليس صورة طبق الأصل",
  literaryContext: "من دورة بعل — KTU/CAT 1.3 III 22–25",
  literaryExplanation:
    "هذا مقطع أدبي أسطوري من دورة بعل الأوغاريتية. نعرضه بوصفه أدبًا قديمًا، لا مثلًا عالميًا ولا شعارًا للشركة ولا رسالة من QIDMU.",
  briefSense: "معنى إنجليزي موجز: «كلمة الشجر وهمس الحجر…»",
  boundaryKicker: "حدّ ظاهر",
  boundaryTitle: "التاريخ دليل. والتأويل اختيار مُعلن.",
  verified: "تاريخ موثّق",
  interpretation: "تأويل QIDMU",
  facts: [
    "الأوغاريتية كتابة مسمارية أبجدية من 30 علامة، موثّقة في أوغاريت القديمة / رأس شمرا على الساحل السوري.",
    "طُبعت العلامات أساسًا في الطين، وكانت الأوغاريتية تُقرأ عمومًا من اليسار إلى اليمين.",
    "هي من أقدم الأنظمة الأبجدية الموثّقة على نطاق واسع، ولا نقدّمها بوصفها «الأبجدية الأولى».",
    "لا نصفها بأنها الأصل المباشر لكل الأبجديات الحديثة، ولا نصف علاماتها بأنها رموز تصويرية.",
  ],
  interpretations: [
    "تستخدم QIDMU استمرار الفكر المكتوب إطارًا معاصرًا لعملها في الذكاء والأنظمة.",
    "اسم الشركة صياغة صوتية حديثة للجذر q-d-m، وليس ادعاءً بنطق قديم محسوم.",
    "الحجرة ومستوى الضوء والختم الحجري تأويلات فنية، وليست إعادة بناء أثرية.",
  ],
  sourcesKicker: "سجل البحث",
  sourcesTitle: "يبقى الدليل على بُعد خطوة واحدة.",
  sourcesBody:
    "نربط مباشرة بالمراجع الثقافية والمتحفية والرقمية والمعجمية والتعليمية الأساسية، ونُبقي الحقائق التاريخية منفصلة عن رسالة الشركة المعاصرة.",
  nextOrigin: "اقرأ الأصل الموثّق",
  nextSystems: "شاهد كيف تبني QIDMU الأنظمة",
};

export function MessageView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <article className={`route-page message-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="message-hero">
        <div className="message-hero-media">
          <Image
            src="/images/qidmu-message-chamber.png"
            alt={
              language === "ar"
                ? "ختم حجري هائل يقسمه مستوى عمودي من الضوء الأخضر المصفر داخل حجرة معمارية مظلمة"
                : "A monumental stone seal divided by a vertical plane of chartreuse light in a dark architectural chamber"
            }
            fill
            priority
            unoptimized
            sizes="(max-width: 960px) 100vw, calc(100vw - 276px)"
          />
        </div>
        <div className="message-light-scan" aria-hidden="true" />
        <span
          className="message-monument-seal ugaritic"
          lang="uga"
          dir="ltr"
          aria-label="Q D M in Ugaritic"
        >
          𐎖𐎄𐎎
        </span>

        <div className="message-hero-copy">
          <PageEyebrow index="M1">{copy.heroLabel}</PageEyebrow>

          <div className="message-upper-languages">
            {messageTranslations.slice(0, 3).map((translation, index) => (
              <p
                id={`message-${translation.code.toLowerCase()}`}
                className="message-translation"
                lang={translation.lang}
                dir={translation.dir}
                key={translation.code}
                style={{ "--reveal-order": index + 1 } as CSSProperties}
              >
                <span>{translation.code}</span>
                <b>{translation.text}</b>
              </p>
            ))}
          </div>

          <h1 lang="en" dir="ltr">
            <span>THE MARK DID NOT END SILENCE.</span>
            <span>IT OPENED A WAY FOR THOUGHT TO TRAVEL.</span>
          </h1>

          <div className="message-lower-languages">
            {messageTranslations.slice(3).map((translation, index) => (
              <p
                id={`message-${translation.code.toLowerCase()}`}
                className="message-translation"
                lang={translation.lang}
                dir={translation.dir}
                key={translation.code}
                style={{ "--reveal-order": index + 5 } as CSSProperties}
              >
                <span>{translation.code}</span>
                <b>{translation.text}</b>
              </p>
            ))}
          </div>

          <p className="message-company-label" lang="en" dir="ltr">
            QIDMU / CONTEMPORARY INTERPRETATION · NOT AN ANCIENT QUOTATION
          </p>
        </div>

        <nav className="message-language-index" aria-label="Message languages">
          <a href="#message-en">EN</a>
          {messageTranslations.map((translation) => (
            <a href={`#message-${translation.code.toLowerCase()}`} key={translation.code}>
              {translation.code}
            </a>
          ))}
        </nav>
      </header>

      <section className="continuum-section" id="message-en">
        <div className="continuum-intro">
          <PageEyebrow index="01">{copy.continuumKicker}</PageEyebrow>
          <h2>{copy.continuumTitle}</h2>
          <p>{copy.continuumIntro}</p>
        </div>
        <div className="continuum-translations">
          {continuumTranslations.map((translation) => (
            <p lang={translation.lang} dir={translation.dir} key={translation.code}>
              <span>{translation.code}</span>
              <b>{translation.text}</b>
            </p>
          ))}
        </div>
        <p className="continuum-label" lang="en" dir="ltr">
          QIDMU / CONTEMPORARY INTERPRETATION · NOT AN ANCIENT QUOTATION
        </p>
      </section>

      <section className="literary-section">
        <div className="literary-heading">
          <PageEyebrow index="02">{copy.literaryKicker}</PageEyebrow>
          <h2>{copy.literaryTitle}</h2>
          <p>{copy.digitalNote}</p>
        </div>

        <blockquote className="literary-text">
          <p className="ugaritic" lang="uga" dir="ltr">
            𐎗𐎂𐎎𐎟𐎓𐎕𐎟𐎆𐎟𐎍𐎃𐎌𐎚𐎟𐎀𐎁𐎐
            <br />
            𐎚𐎀𐎐𐎚𐎟𐎌𐎎𐎎𐎟𐎓𐎎𐎟𐎀𐎗𐎕
            <br />
            𐎚𐎅𐎎𐎚𐎟𐎓𐎎𐎐𐎟𐎋𐎁𐎋𐎁𐎎
          </p>
          <p className="literary-transliteration" lang="uga-Latn" dir="ltr">
            rgm ʿṣ w lḫšt ʾabn
            <br />
            tʾant šmm ʿm ʾarṣ
            <br />
            thmt ʿmn kbkbm
          </p>
        </blockquote>

        <div className="literary-context">
          <strong>{copy.literaryContext}</strong>
          <p>{copy.literaryExplanation}</p>
          <small>{copy.briefSense}</small>
        </div>
      </section>

      <section className="message-boundary-section">
        <header>
          <PageEyebrow index="03">{copy.boundaryKicker}</PageEyebrow>
          <h2>{copy.boundaryTitle}</h2>
        </header>
        <div className="message-boundary-columns">
          <article>
            <span>H / {copy.verified}</span>
            <ol>
              {copy.facts.map((fact, index) => (
                <li key={fact}>
                  <small>0{index + 1}</small>
                  <p>{fact}</p>
                </li>
              ))}
            </ol>
          </article>
          <article>
            <span>Q / {copy.interpretation}</span>
            <ol>
              {copy.interpretations.map((interpretation, index) => (
                <li key={interpretation}>
                  <small>0{index + 1}</small>
                  <p>{interpretation}</p>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      <section className="message-sources-section">
        <header>
          <PageEyebrow index="04">{copy.sourcesKicker}</PageEyebrow>
          <h2>{copy.sourcesTitle}</h2>
          <p>{copy.sourcesBody}</p>
        </header>
        <div className="message-source-list">
          {sources.map((source) => (
            <a href={source.href} target="_blank" rel="noreferrer" key={source.index}>
              <span>{source.index}</span>
              <div>
                <strong>{source.title}</strong>
                <small>{source.publisher}</small>
              </div>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
        <div className="message-next-actions">
          <ArrowLink href="/origin">{copy.nextOrigin}</ArrowLink>
          <ArrowLink href="/systems">{copy.nextSystems}</ArrowLink>
        </div>
      </section>
    </article>
  );
}
