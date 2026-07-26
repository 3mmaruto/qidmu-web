"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Language = "en" | "ar";

const content = {
  en: {
    nav: ["Model", "Capabilities", "Origin", "Identity"],
    navTargets: ["model", "capabilities", "origin", "identity"],
    switchLabel: "العربية",
    live: "LIVE COMPANY",
    founded: "FOUNDED 2026.07.26 · DAMASCUS",
    tagline: "Ahead, made real.",
    intro:
      "QIDMU designs, builds, and operates AI-native products, cloud systems, and digital businesses—from first intent to working reality.",
    primaryCta: "See how we operate",
    secondaryCta: "Read the origin",
    imageNote: "THE CREATION POINT / HUMAN INTENT × AGENTIC EXECUTION",
    modelKicker: "THE OPERATING MODEL",
    modelTitle: "One accountable intelligence.",
    modelBody:
      "A founder sets direction, judgment, and the standard. A network of AI agents expands research, production, orchestration, and quality control. QIDMU is the coherent operating layer between them—and owns the result.",
    human: "HUMAN INTENT",
    humanSub: "Direction · judgment · responsibility",
    agents: "AGENTIC EXECUTION",
    agentsSub: "Research · build · operate · verify",
    output: "WORKING REALITY",
    outputSub: "One system · one standard · one owner",
    principle: "The principle",
    principleQuote:
      "Automate execution. Never automate accountability.",
    capabilityKicker: "WHAT WE BUILD",
    capabilityTitle: "Systems that do more than demo.",
    capabilities: [
      {
        number: "01",
        title: "AI-native products",
        body: "Digital products designed around intelligence as a core operating layer—not a feature added at the end.",
      },
      {
        number: "02",
        title: "Agentic operations",
        body: "Tool-using workflows that research, reason, act, verify, and move work to completion.",
      },
      {
        number: "03",
        title: "Cloud foundations",
        body: "Secure, scalable systems across GCP and modern cloud platforms, shaped for the business they must run.",
      },
      {
        number: "04",
        title: "Business architecture",
        body: "From a valuable repeated action to a product, operating model, and business that can compound.",
      },
    ],
    methodKicker: "THE BUILD SYSTEM",
    methodTitle: "From ambiguity to operation.",
    methodBody:
      "Every engagement moves through the same four gates. The output of each gate becomes the input contract for the next.",
    method: [
      {
        number: "01",
        title: "Frame",
        body: "Define the real outcome, constraints, value, and proof.",
      },
      {
        number: "02",
        title: "Model",
        body: "Design the system, intelligence, data, and operating loops.",
      },
      {
        number: "03",
        title: "Build",
        body: "Ship the smallest complete version at production quality.",
      },
      {
        number: "04",
        title: "Operate",
        body: "Measure, learn, harden, and compound the system.",
      },
    ],
    originKicker: "THE NAME / THE DIRECTION",
    originTitle: "East. Before. In front.",
    originBody:
      "In Ugaritic, qidmu names the east. The same q-d-m root carries the sense of before and in front—one ancient root holding origin, direction, and forward motion.",
    originBodyTwo:
      "Ugarit gave language one of the earliest known alphabetic cuneiform systems. QIDMU takes its three signs as an origin seal, then moves them into a living, modern operating system.",
    pronunciation: "PRONOUNCED / QID·MU",
    originLocation: "UGARIT · NORTHERN SYRIA · LATE BRONZE AGE",
    identityKicker: "IDENTITY CENTER / V1.0",
    identityTitle: "The system behind the signal.",
    identityBody:
      "A contemporary identity built from exact language, disciplined contrast, and the meeting point between material memory and computational precision.",
    primaryLogo: "Primary wordmark",
    originSeal: "Origin seal",
    monogram: "Monogram",
    copy: "Copy",
    copied: "Copied",
    palette: "Core palette",
    type: "Type system",
    voice: "Voice",
    typeLatin: "Geist / Direction and clarity",
    typeOrigin: "Noto Sans Ugaritic / The origin seal",
    typeArabic: "Arabic system sans / Native expression",
    voiceWords: ["Precise", "Calm", "Accountable", "Generative"],
    voiceRule:
      "No hype. No handoff theater. No intelligence without ownership.",
    imageRuleTitle: "Image direction",
    imageRule:
      "Obsidian structure, mineral clay, exact light. Never pseudo-archaeology. Never the usual AI clichés.",
    nowKicker: "FOUNDING RECORD / 0001",
    nowTitle: "This is the now.",
    nowBody:
      "QIDMU begins as it intends to operate: one human, a field of intelligent agents, and a standard larger than either could carry alone.",
    recordLabels: ["Date", "Time", "Place", "State"],
    recordValues: [
      "26 July 2026",
      "17:05:47 · UTC+03",
      "Damascus · Syria",
      "Operating",
    ],
    finalLine: "The next system starts here.",
    footer:
      "QIDMU © 2026 · AI-NATIVE SYSTEMS COMPANY · DAMASCUS / WORLDWIDE",
  },
  ar: {
    nav: ["النموذج", "القدرات", "الأصل", "الهوية"],
    navTargets: ["model", "capabilities", "origin", "identity"],
    switchLabel: "English",
    live: "شركة حيّة",
    founded: "تأسست 2026.07.26 · دمشق",
    tagline: "نصنع ما يأتي، الآن.",
    intro:
      "تصمّم QIDMU وتبني وتدير منتجات مبنية حول الذكاء الاصطناعي، وأنظمة سحابية، وأعمالًا رقمية—من النية الأولى إلى واقع يعمل.",
    primaryCta: "اكتشف كيف نعمل",
    secondaryCta: "اقرأ أصل الاسم",
    imageNote: "نقطة الخلق / نية بشرية × تنفيذ وكيل",
    modelKicker: "نموذج التشغيل",
    modelTitle: "ذكاء واحد. مسؤولية واحدة.",
    modelBody:
      "يضع المؤسس الاتجاه والحكم والمعيار. توسّع شبكة من وكلاء الذكاء الاصطناعي البحث والإنتاج والتنسيق وضبط الجودة. QIDMU هي طبقة التشغيل المتماسكة بينهما—وتملك مسؤولية النتيجة.",
    human: "النية البشرية",
    humanSub: "اتجاه · حكم · مسؤولية",
    agents: "التنفيذ الوكيل",
    agentsSub: "بحث · بناء · تشغيل · تحقق",
    output: "واقع يعمل",
    outputSub: "نظام واحد · معيار واحد · مالك واحد",
    principle: "المبدأ",
    principleQuote: "أتمت التنفيذ. لا تؤتمت المسؤولية.",
    capabilityKicker: "ما نبنيه",
    capabilityTitle: "أنظمة تفعل أكثر من عرض تجريبي.",
    capabilities: [
      {
        number: "01",
        title: "منتجات AI-native",
        body: "منتجات رقمية يُبنى الذكاء في صميم تشغيلها، لا كميزة تُضاف في النهاية.",
      },
      {
        number: "02",
        title: "عمليات Agentic",
        body: "مسارات تستخدم الأدوات لتبحث وتفكّر وتنفّذ وتتحقق، وتنقل العمل حتى الاكتمال.",
      },
      {
        number: "03",
        title: "أسس سحابية",
        body: "أنظمة آمنة وقابلة للتوسّع على GCP والمنصات الحديثة، مصممة للعمل الذي ستديره.",
      },
      {
        number: "04",
        title: "هندسة البيزنس",
        body: "نحوّل الفعل القيّم المتكرر إلى منتج ونموذج تشغيل وبيزنس قادر على التراكم.",
      },
    ],
    methodKicker: "نظام البناء",
    methodTitle: "من الغموض إلى التشغيل.",
    methodBody:
      "يمر كل مشروع عبر أربع بوابات. ناتج كل بوابة يصبح عقد الإدخال للبوابة التي تليها.",
    method: [
      {
        number: "01",
        title: "نؤطّر",
        body: "نحدد النتيجة الحقيقية والقيود والقيمة ودليل النجاح.",
      },
      {
        number: "02",
        title: "نصمّم",
        body: "نرسم النظام والذكاء والبيانات وحلقات التشغيل.",
      },
      {
        number: "03",
        title: "نبني",
        body: "نطلق أصغر نسخة مكتملة بجودة إنتاجية.",
      },
      {
        number: "04",
        title: "نشغّل",
        body: "نقيس ونتعلم ونقوّي النظام ونراكم أثره.",
      },
    ],
    originKicker: "الاسم / الاتجاه",
    originTitle: "الشرق. قبل. أمام.",
    originBody:
      "في الأوغاريتية، تسمّي qidmu الشرق. ويحمل الجذر q-d-m نفسه معنى قبل وأمام—جذر قديم واحد يجمع الأصل والاتجاه والحركة إلى الأمام.",
    originBodyTwo:
      "قدّمت أوغاريت واحدًا من أقدم أنظمة الكتابة الأبجدية المسمارية المعروفة. تأخذ QIDMU علاماتها الثلاث كختم أصل، ثم تدفعها نحو نظام تشغيل حي ومعاصر.",
    pronunciation: "اللفظ / قِد·مو",
    originLocation: "أوغاريت · شمال سوريا · العصر البرونزي المتأخر",
    identityKicker: "مركز الهوية / V1.0",
    identityTitle: "النظام خلف الإشارة.",
    identityBody:
      "هوية معاصرة مبنية على لغة دقيقة، وتباين منضبط، ونقطة اللقاء بين ذاكرة المادة ودقة الحوسبة.",
    primaryLogo: "الشعار الأساسي",
    originSeal: "ختم الأصل",
    monogram: "الرمز المختصر",
    copy: "نسخ",
    copied: "تم النسخ",
    palette: "لوحة الألوان",
    type: "نظام الخطوط",
    voice: "الصوت",
    typeLatin: "Geist / اتجاه ووضوح",
    typeOrigin: "Noto Sans Ugaritic / ختم الأصل",
    typeArabic: "Arabic system sans / تعبير أصيل",
    voiceWords: ["دقيق", "هادئ", "مسؤول", "خلّاق"],
    voiceRule: "بلا ضجيج. بلا تسليم وهمي. بلا ذكاء من دون مسؤولية.",
    imageRuleTitle: "اتجاه الصور",
    imageRule:
      "بنية أوبسيديان، طين معدني، وضوء دقيق. بلا استعراض أثري زائف. بلا كليشيهات AI.",
    nowKicker: "سجل التأسيس / 0001",
    nowTitle: "هذه هي اللحظة.",
    nowBody:
      "تبدأ QIDMU كما تنوي أن تعمل: إنسان واحد، حقل من الوكلاء الأذكياء، ومعيار أكبر مما يستطيع أي طرف حمله وحده.",
    recordLabels: ["التاريخ", "الوقت", "المكان", "الحالة"],
    recordValues: [
      "26 تموز 2026",
      "17:05:47 · UTC+03",
      "دمشق · سوريا",
      "قيد التشغيل",
    ],
    finalLine: "النظام القادم يبدأ من هنا.",
    footer:
      "QIDMU © 2026 · شركة أنظمة AI-NATIVE · دمشق / حول العالم",
  },
} as const;

const colors = [
  { name: "Obsidian", hex: "#08090B", className: "obsidian" },
  { name: "Limestone", hex: "#F1EFE8", className: "limestone" },
  { name: "Signal", hex: "#D9FF43", className: "signal" },
  { name: "Clay", hex: "#A74C2A", className: "clay" },
] as const;

function UgariticMark({
  short = false,
  className = "",
}: {
  short?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`ugaritic ${className}`}
      aria-label={short ? "Ugaritic Qopa" : "Ugaritic QIDMU origin seal"}
    >
      {short ? "𐎖" : "𐎖𐎄𐎎"}
    </span>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [time, setTime] = useState("--:--:--");
  const [copied, setCopied] = useState("");
  const t = content[language];
  const isArabic = language === "ar";

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Damascus",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );

    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const copyValue = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(""), 1500);
    } catch {
      setCopied("");
    }
  };

  return (
    <main className={`site ${isArabic ? "is-arabic" : ""}`} dir={isArabic ? "rtl" : "ltr"}>
      <a className="skip-link" href="#main">
        {isArabic ? "انتقل إلى المحتوى" : "Skip to content"}
      </a>

      <header className="topbar">
        <a className="brand-lockup" href="#main" aria-label="QIDMU home">
          <UgariticMark short className="brand-symbol" />
          <span>QIDMU</span>
        </a>

        <nav className="topnav" aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}>
          {t.nav.map((item, index) => (
            <a key={item} href={`#${t.navTargets[index]}`}>
              {item}
            </a>
          ))}
        </nav>

        <button
          className="language-switch"
          type="button"
          onClick={() => setLanguage(isArabic ? "en" : "ar")}
          aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
        >
          {t.switchLabel}
          <span aria-hidden="true">↗</span>
        </button>
      </header>

      <section className="hero" id="main">
        <div className="hero-image" aria-hidden="true">
          <Image
            src="/images/qidmu-genesis.png"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-image-overlay" />
        </div>

        <div className="hero-grid grid-overlay" aria-hidden="true" />

        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-pill">
              <span className="live-dot" />
              {t.live}
            </span>
            <span>{t.founded}</span>
          </div>

          <div className="hero-title-lockup">
            <h1>QIDMU</h1>
            <UgariticMark className="hero-origin-seal" />
          </div>

          <p className="hero-tagline">{t.tagline}</p>
          <p className="hero-intro">{t.intro}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#model">
              {t.primaryCta}
              <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#origin">
              {t.secondaryCta}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-meta">
          <span>{t.imageNote}</span>
          <span className="now-clock">
            NOW / {time} / SYR
          </span>
        </div>
      </section>

      <section className="section section-model" id="model">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{t.modelKicker}</p>
            <h2>{t.modelTitle}</h2>
          </div>
          <p className="section-lede">{t.modelBody}</p>
        </div>

        <div className="intelligence-model">
          <article className="model-node">
            <span className="model-index">H</span>
            <div>
              <h3>{t.human}</h3>
              <p>{t.humanSub}</p>
            </div>
            <div className="node-signal signal-human" aria-hidden="true" />
          </article>

          <div className="model-operator" aria-hidden="true">
            ×
          </div>

          <article className="model-node">
            <span className="model-index">A</span>
            <div>
              <h3>{t.agents}</h3>
              <p>{t.agentsSub}</p>
            </div>
            <div className="node-signal signal-agents" aria-hidden="true" />
          </article>

          <div className="model-operator" aria-hidden="true">
            =
          </div>

          <article className="model-node model-node-output">
            <UgariticMark short className="model-mark" />
            <div>
              <h3>{t.output}</h3>
              <p>{t.outputSub}</p>
            </div>
            <div className="node-signal signal-output" aria-hidden="true" />
          </article>
        </div>

        <div className="principle-band">
          <span>{t.principle}</span>
          <p>{t.principleQuote}</p>
          <UgariticMark short />
        </div>
      </section>

      <section className="section section-capabilities" id="capabilities">
        <div className="section-heading compact-heading">
          <div>
            <p className="section-kicker">{t.capabilityKicker}</p>
            <h2>{t.capabilityTitle}</h2>
          </div>
        </div>

        <div className="capability-grid">
          {t.capabilities.map((capability) => (
            <article className="capability-card" key={capability.number}>
              <span>{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.body}</p>
              <div className="capability-wedge" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="method-section">
        <div className="method-copy">
          <p className="section-kicker">{t.methodKicker}</p>
          <h2>{t.methodTitle}</h2>
          <p>{t.methodBody}</p>
        </div>

        <div className="method-steps">
          {t.method.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="origin-section" id="origin">
        <div className="origin-image">
          <Image
            src="/images/qidmu-origin.png"
            alt={
              isArabic
                ? "طين معدني يتحول إلى شبكة أوبسيديان مضيئة"
                : "Mineral clay transforming into a luminous obsidian grid"
            }
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>

        <div className="origin-copy">
          <p className="section-kicker">{t.originKicker}</p>
          <UgariticMark className="origin-seal-large" />
          <h2>{t.originTitle}</h2>
          <p>{t.originBody}</p>
          <p>{t.originBodyTwo}</p>

          <div className="origin-facts">
            <span>{t.pronunciation}</span>
            <span>{t.originLocation}</span>
          </div>
        </div>
      </section>

      <section className="section identity-section" id="identity">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{t.identityKicker}</p>
            <h2>{t.identityTitle}</h2>
          </div>
          <p className="section-lede">{t.identityBody}</p>
        </div>

        <div className="logo-system">
          <article className="logo-panel logo-panel-primary">
            <div className="panel-label">
              <span>01 / {t.primaryLogo}</span>
              <button
                type="button"
                onClick={() => copyValue("QIDMU", "wordmark")}
              >
                {copied === "wordmark" ? t.copied : t.copy}
              </button>
            </div>
            <div className="wordmark-display">QIDMU</div>
          </article>

          <article className="logo-panel logo-panel-seal">
            <div className="panel-label">
              <span>02 / {t.originSeal}</span>
              <button
                type="button"
                onClick={() => copyValue("𐎖𐎄𐎎", "seal")}
              >
                {copied === "seal" ? t.copied : t.copy}
              </button>
            </div>
            <UgariticMark className="seal-display" />
          </article>

          <article className="logo-panel logo-panel-mark">
            <div className="panel-label">
              <span>03 / {t.monogram}</span>
              <button
                type="button"
                onClick={() => copyValue("𐎖", "mark")}
              >
                {copied === "mark" ? t.copied : t.copy}
              </button>
            </div>
            <UgariticMark short className="mark-display" />
          </article>
        </div>

        <div className="identity-details">
          <article className="identity-card palette-card">
            <p className="identity-card-title">{t.palette}</p>
            <div className="color-list">
              {colors.map((color) => (
                <button
                  type="button"
                  className="color-row"
                  onClick={() => copyValue(color.hex, color.hex)}
                  key={color.hex}
                  title={`${t.copy} ${color.hex}`}
                >
                  <span className={`color-swatch ${color.className}`} />
                  <span>{color.name}</span>
                  <span>
                    {copied === color.hex ? t.copied : color.hex}
                  </span>
                </button>
              ))}
            </div>
          </article>

          <article className="identity-card type-card">
            <p className="identity-card-title">{t.type}</p>
            <div className="type-sample latin-sample">Aa</div>
            <p>{t.typeLatin}</p>
            <div className="type-sample origin-type-sample">
              <UgariticMark />
            </div>
            <p>{t.typeOrigin}</p>
            <div className="type-sample arabic-sample">أب</div>
            <p>{t.typeArabic}</p>
          </article>

          <article className="identity-card voice-card">
            <p className="identity-card-title">{t.voice}</p>
            <div className="voice-words">
              {t.voiceWords.map((word) => (
                <span key={word}>{word}</span>
              ))}
            </div>
            <blockquote>{t.voiceRule}</blockquote>
          </article>

          <article className="identity-card image-rule-card">
            <div className="image-rule-thumb">
              <Image
                src="/images/qidmu-genesis.png"
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 25vw"
              />
            </div>
            <div>
              <p className="identity-card-title">{t.imageRuleTitle}</p>
              <p>{t.imageRule}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="now-section">
        <div className="now-mark" aria-hidden="true">
          <UgariticMark short />
        </div>
        <div className="now-copy">
          <p className="section-kicker">{t.nowKicker}</p>
          <h2>{t.nowTitle}</h2>
          <p>{t.nowBody}</p>
        </div>

        <dl className="founding-record">
          {t.recordLabels.map((label, index) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{t.recordValues[index]}</dd>
            </div>
          ))}
          <div>
            <dt>NOW / SYR</dt>
            <dd className="record-live">
              <span className="live-dot" />
              {time}
            </dd>
          </div>
        </dl>

        <p className="final-line">{t.finalLine}</p>
      </section>

      <footer>
        <a className="brand-lockup footer-brand" href="#main">
          <UgariticMark short className="brand-symbol" />
          <span>QIDMU</span>
        </a>
        <p>{t.footer}</p>
        <a href="#main" aria-label={isArabic ? "العودة إلى الأعلى" : "Back to top"}>
          ↑
        </a>
      </footer>
    </main>
  );
}
