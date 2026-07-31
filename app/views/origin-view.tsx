"use client";

import Image from "next/image";
import { ArrowLink, PageEyebrow, SectionIntro } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const sources = [
  {
    index: "S1",
    title: {
      en: "The discovery of Ugarit",
      ar: "قصة اكتشاف أوغاريت",
    },
    publisher: {
      en: "French Ministry of Culture / Mission of Ras Shamra–Ugarit",
      ar: "وزارة الثقافة الفرنسية / بعثة رأس شمرا–أوغاريت",
    },
    href: "https://archeologie.culture.gouv.fr/ougarit/fr/une-decouverte-fortuite-dans-les-annees-1920",
  },
  {
    index: "S2",
    title: {
      en: "The alphabets at Ugarit",
      ar: "الأبجديات في أوغاريت",
    },
    publisher: {
      en: "French Ministry of Culture / Mission of Ras Shamra–Ugarit",
      ar: "وزارة الثقافة الفرنسية / بعثة رأس شمرا–أوغاريت",
    },
    href: "https://archeologie.culture.gouv.fr/ougarit/fr/les-alphabets-ougarit",
  },
  {
    index: "S3",
    title: {
      en: "Textual documentation and languages",
      ar: "التوثيق النصي واللغات",
    },
    publisher: {
      en: "French Ministry of Culture / Mission of Ras Shamra–Ugarit",
      ar: "وزارة الثقافة الفرنسية / بعثة رأس شمرا–أوغاريت",
    },
    href: "https://archeologie.culture.gouv.fr/ougarit/fr/corpus-et-langue-la-documentation-textuelle-dougarit",
  },
  {
    index: "S4",
    title: {
      en: "Ugarit (Tell Shamra), Tentative List",
      ar: "أوغاريت (تل شمرا)، القائمة التمهيدية",
    },
    publisher: { en: "UNESCO World Heritage Centre", ar: "مركز التراث العالمي / اليونسكو" },
    href: "https://whc.unesco.org/en/tentativelists/1292/",
  },
  {
    index: "S5",
    title: {
      en: "Ugaritic Unicode character chart",
      ar: "الجدول الرسمي لمحارف الأوغاريتية",
    },
    publisher: { en: "The Unicode Consortium", ar: "اتحاد Unicode" },
    href: "https://www.unicode.org/charts/PDF/U10380.pdf",
  },
  {
    index: "S6",
    title: {
      en: "Readable lexical entry for 𐎖𐎄𐎎",
      ar: "مدخل معجمي قابل للقراءة للرمز 𐎖𐎄𐎎",
    },
    publisher: {
      en: "Wiktionary, with references for further checking",
      ar: "Wiktionary، مع مراجع لمزيد من التحقق",
    },
    href: "https://en.wiktionary.org/wiki/%F0%90%8E%96%F0%90%8E%84%F0%90%8E%8E",
  },
];

const english = {
  eyebrow: "Origin / Ugarit · Ancient Syria",
  title: "An ancient direction. A modern decision.",
  heroBody:
    "QIDMU takes its origin seal from the Ugaritic consonants Q-D-M—associated with the east and with what stands before. The signs are ancient. The wordmark is ours. The direction is deliberate.",
  imageNote: "VISUAL INTERPRETATION / NOT AN ARCHAEOLOGICAL RECONSTRUCTION",
  preciseKicker: "The name, precisely",
  preciseTitle: "The consonants are preserved. The vowels are reconstructed.",
  preciseBody:
    "𐎖𐎄𐎎 records Q–D–M. Ugaritic lexicography associates the noun with east; the same written form is also attested in the semantic field of before and in front. Because alphabetic Ugaritic does not fully record vowels, scholars reconstruct the ancient vocalization.",
  preciseStatement:
    "QIDMU is the contemporary form chosen for the company—not a claim that one ancient pronunciation is certain.",
  verified: "Documented",
  interpreted: "QIDMU interpretation / 2026",
  verifiedText:
    "Q-D-M · east · before / in front · an Ugaritic consonantal form",
  interpretedText:
    "From the east, toward what has not been built yet.",
  historyKicker: "The place behind the signs",
  historyTitle: "A connected city, not an isolated relic.",
  historyBody:
    "Ugarit was a working system of exchange on the coast of present-day Syria. Goods, languages, writing systems, law, craft, and ideas moved through the city between the Mediterranean and inland routes.",
  facts: [
    {
      number: "c. 10 km",
      title: "North of Latakia",
      body: "The archaeological site at Ras Shamra lies on the Syrian coast, near the port site of Minet el-Beida.",
    },
    {
      number: "1929",
      title: "Excavations begin",
      body: "Regular excavations began after a chance 1928 tomb discovery; texts later identified Ras Shamra as ancient Ugarit.",
    },
    {
      number: "30",
      title: "Alphabetic signs",
      body: "Ugaritic scribes used a cuneiform alphabet of thirty signs, primarily for the local language.",
    },
    {
      number: "5+",
      title: "Writing systems",
      body: "The archive reflects several languages and writing systems—a material record of a connected Levantine kingdom.",
    },
  ],
  alphabetKicker: "Thirty signs, built to work",
  alphabetTitle: "Complexity reduced into a usable system.",
  alphabetBody:
    "The Ugaritic alphabet is an essential link in the history of alphabetic writing. It was practical, local, and capable of carrying administration, ritual, teaching, and literature. The archaeological mission also cautions that it does not appear to have had a direct heir and should not be presented as the parent of every later alphabet.",
  inheritKicker: "What we carry forward",
  inheritTitle: "Not antiquity as decoration. A precedent for systems.",
  inherit: [
    "Local intelligence with international reach.",
    "Different languages working inside one connected world.",
    "A limited set of signs made capable of carrying complexity.",
    "Invention grounded in place, but not confined by it.",
  ],
  poeticLabel: "A contemporary line—not a historical translation",
  poetic: "Those who come from the east build what stands ahead.",
  sourceKicker: "Research record",
  sourceTitle: "The sources remain visible.",
  sourceBody:
    "Historical claims on this page are kept separate from QIDMU’s interpretation. The generated artwork is identified as interpretation, never as archaeological evidence.",
  sourceNote:
    "Accuracy note: Ugarit is on Syria’s UNESCO Tentative List; it is not currently presented here as an inscribed World Heritage Site. Last reviewed 30 July 2026.",
  messageNext: "Continue into the human continuum",
  next: "See how the origin becomes identity",
};

const arabic = {
  eyebrow: "الأصل / أوغاريت · سوريا القديمة",
  title: "اتجاه قديم. قرار معاصر.",
  heroBody:
    "يأخذ QIDMU ختمه الأصلي من الحروف الأوغاريتية Q-D-M، المرتبطة بالشرق وبما يقف قبلنا. العلامات قديمة، أما الاسم البصري فلنا، والاتجاه قرار واعٍ.",
  imageNote: "تأويل بصري / ليس إعادة بناء أثرية",
  preciseKicker: "الاسم، بدقة",
  preciseTitle: "الحروف الساكنة محفوظة. الحركات مُعاد بناؤها.",
  preciseBody:
    "تسجّل 𐎖𐎄𐎎 الحروف Q–D–M. تربط المعاجم الأوغاريتية الاسم بالشرق، وترد الصيغة المكتوبة نفسها في حقل «قبل / أمام». ولأن الكتابة الأوغاريتية الأبجدية لا تسجّل الحركات كاملة، فإن النطق القديم يُعاد بناؤه علميًا ولا يُقرأ بيقين كامل.",
  preciseStatement:
    "QIDMU هو الشكل المعاصر الذي اخترناه للشركة، وليس ادعاءً بأن نطقًا أوغاريتيًا واحدًا محسوم.",
  verified: "موثّق",
  interpreted: "تأويل QIDMU / 2026",
  verifiedText:
    "Q-D-M · الشرق · قبل / أمام · صيغة ساكنة أوغاريتية",
  interpretedText:
    "من الشرق، نحو ما لم يُبنَ بعد.",
  historyKicker: "المكان خلف العلامات",
  historyTitle: "مدينة متصلة، لا أثر معزول.",
  historyBody:
    "كانت أوغاريت نظامًا حيًا للتبادل على ساحل سوريا الحالية. عبرتها السلع واللغات وأنظمة الكتابة والقانون والحِرف والأفكار بين المتوسط وطرق الداخل.",
  facts: [
    {
      number: "نحو 10 كم",
      title: "شمال اللاذقية",
      body: "يقع موقع رأس شمرا الأثري على الساحل السوري قرب موقع الميناء في مينة البيضا.",
    },
    {
      number: "1929",
      title: "بدء الحفريات",
      body: "بدأت الحفريات المنتظمة بعد اكتشاف قبر مصادفة عام 1928، ثم عرّفت النصوص رأس شمرا بأوغاريت القديمة.",
    },
    {
      number: "30",
      title: "علامة أبجدية",
      body: "استخدم كتبة أوغاريت أبجدية مسمارية من ثلاثين علامة، أساسًا لكتابة اللغة المحلية.",
    },
    {
      number: "+5",
      title: "أنظمة كتابة",
      body: "يعكس الأرشيف عدة لغات وأنظمة كتابة؛ سجلًا ماديًا لمملكة شامية مترابطة.",
    },
  ],
  alphabetKicker: "ثلاثون علامة، صُمّمت لتعمل",
  alphabetTitle: "اختزال التعقيد إلى نظام قابل للاستخدام.",
  alphabetBody:
    "الأبجدية الأوغاريتية محطة أساسية في تاريخ الكتابة الأبجدية. كانت عملية ومحلية وقادرة على حمل الإدارة والطقس والتعليم والأدب. وتحذّر البعثة الأثرية أيضًا من أنها لا تبدو ذات وريث مباشر، لذلك لا نقدّمها كأم لكل الأبجديات اللاحقة.",
  inheritKicker: "ما نحمله إلى الأمام",
  inheritTitle: "ليست العراقة زينة. إنها سابقة في بناء الأنظمة.",
  inherit: [
    "ذكاء محلي بمدى دولي.",
    "لغات مختلفة تعمل داخل عالم متصل.",
    "مجموعة محدودة من العلامات تحمل تعقيدًا واسعًا.",
    "ابتكار متجذر في المكان، من دون أن يُحبس داخله.",
  ],
  poeticLabel: "سطر معاصر، لا ترجمة تاريخية",
  poetic: "القادمون من الشرق يبنون ما يقف في الأمام.",
  sourceKicker: "سجل البحث",
  sourceTitle: "المصادر تبقى ظاهرة.",
  sourceBody:
    "نفصل الادعاءات التاريخية في هذه الصفحة عن تأويل QIDMU. ونعرّف الصورة المولدة كتأويل بصري دائمًا، لا كدليل أثري.",
  sourceNote:
    "ملاحظة دقة: أوغاريت مدرجة على القائمة التمهيدية السورية لدى UNESCO، ولا نقدّمها هنا كموقع مسجل حاليًا على قائمة التراث العالمي. آخر مراجعة: 30 تموز 2026.",
  messageNext: "تابع إلى الاستمرارية الإنسانية",
  next: "شاهد كيف يتحول الأصل إلى هوية",
};

export function OriginView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <article className={`route-page origin-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="origin-hero">
        <div className="origin-hero-media">
          <Image
            src="/images/qidmu-origin.png"
            alt={
              language === "ar"
                ? "تأويل بصري ينتقل من أثر طيني إلى شبكة ضوئية معاصرة"
                : "A visual interpretation moving from clay impressions into a contemporary field of light"
            }
            fill
            priority
            sizes="(max-width: 760px) 100vw, calc(100vw - 276px)"
          />
          <div className="origin-hero-overlay" />
        </div>
        <div className="origin-hero-copy">
          <PageEyebrow index="03">{copy.eyebrow}</PageEyebrow>
          <div className="origin-glyph ugaritic">𐎖𐎄𐎎</div>
          <h1>{copy.title}</h1>
          <p>{copy.heroBody}</p>
        </div>
        <p className="origin-image-note">{copy.imageNote}</p>
      </header>

      <section className="content-section precise-name-section">
        <SectionIntro
          kicker={copy.preciseKicker}
          title={copy.preciseTitle}
          body={copy.preciseBody}
        />
        <div className="name-proof">
          <div className="name-proof-word">
            <span className="ugaritic">𐎖𐎄𐎎</span>
            <strong>Q — D — M</strong>
          </div>
          <p>{copy.preciseStatement}</p>
        </div>
        <div className="fact-interpretation">
          <article>
            <span>{copy.verified}</span>
            <p>{copy.verifiedText}</p>
          </article>
          <article>
            <span>{copy.interpreted}</span>
            <p>{copy.interpretedText}</p>
          </article>
        </div>
      </section>

      <section className="content-section history-section">
        <SectionIntro
          kicker={copy.historyKicker}
          title={copy.historyTitle}
          body={copy.historyBody}
        />
        <div className="history-facts">
          {copy.facts.map((fact) => (
            <article key={fact.number}>
              <strong>{fact.number}</strong>
              <h3>{fact.title}</h3>
              <p>{fact.body}</p>
            </article>
          ))}
        </div>
      </section>

      <figure className="horizon-figure">
        <div>
          <Image
            src="/images/qidmu-east-horizon.png"
            alt={
              language === "ar"
                ? "تأويل فني لأفق شرقي ينتقل بين طبقات طينية وبنية حاسوبية"
                : "An artistic interpretation of an eastern horizon between clay strata and computational space"
            }
            fill
            sizes="(max-width: 760px) 100vw, calc(100vw - 276px)"
          />
        </div>
        <figcaption>
          <span>VISUAL INTERPRETATION / 2026</span>
          <p>{copy.interpretedText}</p>
        </figcaption>
      </figure>

      <section className="content-section alphabet-section">
        <SectionIntro
          kicker={copy.alphabetKicker}
          title={copy.alphabetTitle}
          body={copy.alphabetBody}
        />
        <div className="alphabet-field" aria-hidden="true">
          <span className="ugaritic">𐎀𐎁𐎂𐎃𐎄𐎅𐎆𐎇𐎈𐎉</span>
          <span className="ugaritic">𐎊𐎋𐎌𐎍𐎎𐎏𐎐𐎑𐎒𐎓</span>
          <span className="ugaritic">𐎔𐎕𐎖𐎗𐎘𐎙𐎚𐎛𐎜𐎝</span>
        </div>
      </section>

      <section className="content-section inheritance-section">
        <SectionIntro
          kicker={copy.inheritKicker}
          title={copy.inheritTitle}
        />
        <ol className="inheritance-list">
          {copy.inherit.map((item, index) => (
            <li key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
        <blockquote className="poetic-line">
          <span>{copy.poeticLabel}</span>
          {copy.poetic}
        </blockquote>
      </section>

      <section className="content-section sources-section">
        <SectionIntro
          kicker={copy.sourceKicker}
          title={copy.sourceTitle}
          body={copy.sourceBody}
        />
        <div className="source-list">
          {sources.map((source) => (
            <a
              href={source.href}
              target="_blank"
              rel="noreferrer"
              key={source.index}
            >
              <span>{source.index}</span>
              <div>
                <strong>
                  {language === "ar" ? source.title.ar : source.title.en}
                </strong>
                <small>
                  {language === "ar"
                    ? source.publisher.ar
                    : source.publisher.en}
                </small>
              </div>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
        <p className="source-note">{copy.sourceNote}</p>
        <div className="section-next-link">
          <ArrowLink href="/message">{copy.messageNext}</ArrowLink>
          <ArrowLink href="/identity">{copy.next}</ArrowLink>
        </div>
      </section>
    </article>
  );
}
