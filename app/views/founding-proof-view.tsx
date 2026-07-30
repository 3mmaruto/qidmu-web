"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLink, PageEyebrow, SectionIntro } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const english = {
  eyebrow: "Proof 0001 / Founding system",
  title: "The first system QIDMU built was QIDMU.",
  lede:
    "A transparent founding record: how a human–AI decision core turned an ambiguous idea into a sourced name, operating model, identity system, multi-route company platform, and verified release path.",
  meta: [
    ["CLASS", "Internal founding proof"],
    ["CYCLE", "26–30 July 2026"],
    ["STATE", "Build 03 / release candidate"],
    ["WEBSITE", "Not deployed"],
  ],
  disclosureLabel: "Visibility disclosure",
  disclosure:
    "This is not a customer case. The GitHub source repository is temporarily public by founder-authorized exception. That is public exposure of the source and identity, even though the company website itself has not been deployed.",
  tocLabel: "Follow the record",
  toc: [
    ["brief", "Brief"],
    ["evidence", "Evidence"],
    ["trace", "Operating trace"],
    ["decisions", "Decisions"],
    ["timeline", "Timeline"],
    ["artifacts", "Artifacts"],
    ["boundary", "Boundary"],
  ],
  statementLabel: "The brief",
  statement:
    "Create a company that can design, build, and operate AI-native systems—then make the company itself the first proof that its operating model can move from ambiguity to accountable output.",
  constraintLabel: "The constraint",
  constraints: [
    "No inherited brand or organization.",
    "No fictional client, revenue, or market result.",
    "No public site launch before the launch gates.",
    "One human and one artificial intelligence at the decision core.",
  ],
  evidenceKicker: "Build 02 evidence snapshot",
  evidenceTitle: "A release record, not a claim of scale.",
  evidenceBody:
    "These numbers describe the founding system as verified on 30 July 2026. They are production artifacts and validation events—not customer or market metrics.",
  metrics: [
    ["06", "Core routes", "Overview, company, systems, origin, identity, docs"],
    ["02", "Languages", "English and Arabic creative review system"],
    ["06", "Outlined marks", "Seal and monogram across three color modes"],
    ["02", "Saved versions", "Sites release candidates, both undeployed"],
    ["32s", "CI validation", "GitHub Actions run #2 completed successfully"],
    ["00", "Website deployments", "No preview or live website URL exists"],
  ],
  ledgerKicker: "Verified record",
  ledgerTitle: "The claims resolve to inspectable evidence.",
  ledgerBody:
    "The snapshot below records the source-of-truth state immediately before Build 03 began. Build 03 extends that history; it does not rewrite it.",
  ledger: [
    {
      ref: "SRC-01",
      claim: "Source synchronized",
      evidence: "HEAD = origin/main = 2b983e5",
      state: "VERIFIED",
      href: "https://github.com/3mmaruto/qidmu-web/commit/2b983e50e3b5c2263ab454bfa82054cf49751764",
    },
    {
      ref: "CI-02",
      claim: "Lint + production build",
      evidence: "GitHub Actions run #2 · 32 seconds",
      state: "PASSED",
      href: "https://github.com/3mmaruto/qidmu-web/actions/runs/30503543993",
    },
    {
      ref: "REL-02",
      claim: "Release candidates preserved",
      evidence: "Sites versions 1 + 2 · no preview or live URL",
      state: "HELD",
    },
    {
      ref: "VIS-01",
      claim: "Repository visibility",
      evidence: "Public · temporary founder-authorized exception",
      state: "EXPOSED",
      href: "https://github.com/3mmaruto/qidmu-web",
    },
  ],
  systemKicker: "The operating trace",
  systemTitle: "Dialogue became a delivery system.",
  systemBody:
    "The work did not move through a chain of departments. It moved through a decision core, bounded agent work, evidence, and explicit release gates.",
  trace: [
    {
      number: "01",
      title: "Frame",
      role: "HUMAN × AI",
      body: "The founder brought intent, standards, cultural context, and ambition. AI challenged the category, translated it into operating questions, and kept decisions explicit.",
    },
    {
      number: "02",
      title: "Research",
      role: "SPECIALIZED AGENTS",
      body: "Naming, historical sources, information architecture, SEO foundations, visual direction, and GitHub delivery were investigated in parallel.",
    },
    {
      number: "03",
      title: "Decide",
      role: "SHARED CORE",
      body: "The name, origin seal, primary images, governance language, route architecture, and stealth gates survived dialogue and correction.",
    },
    {
      number: "04",
      title: "Build",
      role: "CODE × CONTENT × IDENTITY",
      body: "The decisions became a responsive bilingual platform, vector assets, structured content, metadata, source control, and CI.",
    },
    {
      number: "05",
      title: "Verify",
      role: "EVIDENCE GATES",
      body: "Historical claims gained visible sources; linguistic overreach was corrected; lint, production build, Git history, and CI established technical proof.",
    },
    {
      number: "06",
      title: "Hold",
      role: "RELEASE CONTROL",
      body: "Release candidates were saved while site deployment, Pages, indexing, domain purchase, and the public launch switch remained off.",
    },
  ],
  decisionsKicker: "Decision ledger",
  decisionsTitle: "The useful moments were the corrections.",
  decisionsBody:
    "The record keeps disagreement and revision visible. A dual-intelligence model is not valuable because it agrees quickly; it is valuable when it improves the decision.",
  decisionLabels: ["INITIAL", "CHALLENGE", "OUTCOME"],
  decisions: [
    {
      label: "NAME",
      initial: "Find an ancient word with a powerful symbol.",
      challenge:
        "Separate documented Ugaritic meaning from a modern brand interpretation.",
      outcome:
        "QIDMU became the contemporary wordmark; 𐎖𐎄𐎎 became the origin seal. The site explicitly avoids claiming one certain ancient vocalization.",
    },
    {
      label: "IMAGERY",
      initial: "Generate a complete visual world.",
      challenge:
        "The founder identified that the first two images carried more invention than the literal governance composition.",
      outcome:
        "The first two became the primary home and origin images. The third remained an Open Graph asset; a new horizon interpretation was added with an evidence label.",
    },
    {
      label: "PRESENCE",
      initial: "Create a strong company landing page.",
      challenge:
        "A real enterprise presence needs depth without showing every destination at once.",
      outcome:
        "The page became a multi-route platform with a persistent side rail, dedicated company, systems, origin, identity, and docs surfaces.",
    },
    {
      label: "DELIVERY",
      initial: "Prepare a site for launch.",
      challenge:
        "Source control and release proof must exist without accidentally publishing the company site.",
      outcome:
        "Git history, protected main, passing CI, and saved Sites versions were established while Pages and site deployment stayed disabled.",
    },
  ],
  timelineKicker: "Founding timeline",
  timelineTitle: "Four dates. One connected system.",
  timeline: [
    {
      date: "26 JUL",
      title: "Identity begins",
      body: "QIDMU is selected; the origin seal, monogram, first imagery, bilingual narrative, and initial company site reach a savepoint.",
    },
    {
      date: "27 JUL",
      title: "Launch discipline enters",
      body: "Dual-intelligence governance is clarified. The stealth-to–Big Bang gates and digital presence map become explicit.",
    },
    {
      date: "30 JUL",
      title: "The platform gains depth",
      body: "Six substantive routes, a sourced origin story, outlined vector assets, structured data, release controls, and Sites version 2 are completed.",
    },
    {
      date: "30 JUL",
      title: "Source becomes verifiable",
      body: "The full history reaches GitHub, CI passes, main receives protection, and hosting remains disabled.",
    },
  ],
  artifactsKicker: "Inspect the artifacts",
  artifactsTitle: "The proof is distributed across the system.",
  artifacts: [
    ["/company", "Company", "Governance and accountability"],
    ["/systems", "Systems", "Capability and delivery architecture"],
    ["/origin", "Origin", "Source-backed naming record"],
    ["/identity", "Identity", "Seal, monogram, imagery, type, and voice"],
    ["/docs", "Docs", "Versioned operating definitions"],
    ["https://github.com/3mmaruto/qidmu-web", "Repository", "Git history and CI record"],
  ],
  boundaryKicker: "Proof boundary",
  boundaryTitle: "What this demonstrates—and what it does not.",
  proves: "This record demonstrates",
  provesItems: [
    "Turning an ambiguous founding intent into one coherent identity and operating system.",
    "Using parallel agents without fragmenting decision ownership.",
    "Correcting narrative claims when stronger evidence appears.",
    "Carrying design, code, documentation, CI, and release control as one delivery path.",
  ],
  notProves: "This record does not yet demonstrate",
  notProvesItems: [
    "Customer ROI, revenue, or public market demand.",
    "Production behavior under real user load.",
    "Trademark clearance or legal-entity readiness.",
    "A completed public launch or owned canonical domain.",
  ],
  closingKicker: "The result",
  closingTitle: "A company became its own first accountable artifact.",
  closingBody:
    "Proof 0001 is intentionally self-referential and intentionally bounded. The next proof must leave the founding system and create value in another real operating context.",
  closingLink: "Read the systems we build",
};

const arabic = {
  eyebrow: "الدليل 0001 / نظام التأسيس",
  title: "أول نظام بنته QIDMU كان QIDMU نفسها.",
  lede:
    "سجل تأسيس شفاف: كيف حوّلت نواة قرار بشرية–اصطناعية فكرة غامضة إلى اسم موثق ونموذج تشغيل ونظام هوية ومنصة شركة متعددة الصفحات ومسار إصدار متحقق.",
  meta: [
    ["التصنيف", "دليل تأسيس داخلي"],
    ["الدورة", "26–30 تموز 2026"],
    ["الحالة", "Build 03 / مرشح إصدار"],
    ["الموقع", "غير منشور"],
  ],
  disclosureLabel: "إفصاح الظهور",
  disclosure:
    "هذه ليست حالة عميل. مستودع GitHub عام مؤقتًا باستثناء صريح وافق عليه المؤسس. هذا ظهور عام للمصدر والهوية، رغم أن موقع الشركة نفسه لم يُنشر.",
  tocLabel: "تتبّع السجل",
  toc: [
    ["brief", "المسألة"],
    ["evidence", "الدليل"],
    ["trace", "أثر التشغيل"],
    ["decisions", "القرارات"],
    ["timeline", "الخط الزمني"],
    ["artifacts", "المخرجات"],
    ["boundary", "الحدود"],
  ],
  statementLabel: "المسألة",
  statement:
    "إنشاء شركة تستطيع تصميم أنظمة AI-native وبناءها وتشغيلها، ثم جعل الشركة نفسها أول دليل على أن نموذجها يستطيع الانتقال من الغموض إلى مخرج مسؤول.",
  constraintLabel: "القيد",
  constraints: [
    "لا براند أو مؤسسة موروثة.",
    "لا عميل أو إيراد أو نتيجة سوق متخيلة.",
    "لا إطلاق عام للموقع قبل بوابات الإطلاق.",
    "إنسان وذكاء اصطناعي واحد في نواة القرار.",
  ],
  evidenceKicker: "لقطة دليل Build 02",
  evidenceTitle: "سجل إصدار، لا ادعاء توسع.",
  evidenceBody:
    "تصف هذه الأرقام نظام التأسيس كما تم التحقق منه في 30 تموز 2026. إنها مخرجات إنتاج وأحداث تحقق، وليست مقاييس عملاء أو سوق.",
  metrics: [
    ["06", "مسارات أساسية", "النظرة العامة والشركة والأنظمة والأصل والهوية والوثائق"],
    ["02", "لغتان", "نظام مراجعة إبداعية بالإنجليزية والعربية"],
    ["06", "علامات متجهية", "الختم والمونوجرام بثلاثة أوضاع لونية"],
    ["02", "نسختان محفوظتان", "مرشحا إصدار في Sites، كلاهما غير منشور"],
    ["32ث", "تحقق CI", "نجاح GitHub Actions run #2"],
    ["00", "نشر للموقع", "لا يوجد رابط معاينة أو رابط حي للموقع"],
  ],
  ledgerKicker: "سجل مثبت",
  ledgerTitle: "ترجع الادعاءات إلى أدلة قابلة للفحص.",
  ledgerBody:
    "تسجل اللقطة التالية حالة مصدر الحقيقة مباشرة قبل بدء Build 03. يمدّد Build 03 هذا التاريخ ولا يعيد كتابته.",
  ledger: [
    {
      ref: "SRC-01",
      claim: "تزامن المصدر",
      evidence: "HEAD = origin/main = 2b983e5",
      state: "مُتحقق",
      href: "https://github.com/3mmaruto/qidmu-web/commit/2b983e50e3b5c2263ab454bfa82054cf49751764",
    },
    {
      ref: "CI-02",
      claim: "فحص lint + البناء الإنتاجي",
      evidence: "GitHub Actions run #2 · 32 ثانية",
      state: "ناجح",
      href: "https://github.com/3mmaruto/qidmu-web/actions/runs/30503543993",
    },
    {
      ref: "REL-02",
      claim: "حفظ مرشحي الإصدار",
      evidence: "Sites versions 1 + 2 · بلا رابط معاينة أو رابط حي",
      state: "محفوظ",
    },
    {
      ref: "VIS-01",
      claim: "رؤية المستودع",
      evidence: "عام · استثناء مؤقت بموافقة المؤسس",
      state: "ظاهر",
      href: "https://github.com/3mmaruto/qidmu-web",
    },
  ],
  systemKicker: "أثر التشغيل",
  systemTitle: "تحوّل الحوار إلى نظام تسليم.",
  systemBody:
    "لم يتحرك العمل عبر سلسلة أقسام. تحرك عبر نواة قرار وعمل وكيلي محدود وأدلة وبوابات إصدار صريحة.",
  trace: [
    {
      number: "01",
      title: "التأطير",
      role: "إنسان × AI",
      body: "جلب المؤسس القصد والمعيار والسياق الثقافي والطموح. اختبر AI الفئة، وحوّلها إلى أسئلة تشغيل، وأبقى القرارات صريحة.",
    },
    {
      number: "02",
      title: "البحث",
      role: "وكلاء متخصصون",
      body: "بُحثت التسمية والمصادر التاريخية وبنية المعلومات وأساس SEO والاتجاه البصري وتسليم GitHub بالتوازي.",
    },
    {
      number: "03",
      title: "القرار",
      role: "النواة المشتركة",
      body: "صمد الاسم وختم الأصل والصور الأساسية ولغة الحوكمة وبنية المسارات وبوابات التخفي أمام الحوار والتصحيح.",
    },
    {
      number: "04",
      title: "البناء",
      role: "كود × محتوى × هوية",
      body: "تحولت القرارات إلى منصة متجاوبة ثنائية اللغة وأصول متجهية ومحتوى منظم وميتا وضبط مصدر وCI.",
    },
    {
      number: "05",
      title: "التحقق",
      role: "بوابات الدليل",
      body: "أُضيفت مصادر مرئية للادعاءات التاريخية، وصُحّح الإفراط اللغوي، وأثبت lint والبناء وGit وCI السلامة التقنية.",
    },
    {
      number: "06",
      title: "الاحتفاظ",
      role: "تحكم الإصدار",
      body: "حُفظ مرشحا إصدار، بينما بقي نشر الموقع وPages والفهرسة وشراء الدومين ومفتاح الإطلاق العام مغلقًا.",
    },
  ],
  decisionsKicker: "سجل القرارات",
  decisionsTitle: "اللحظات المفيدة كانت لحظات التصحيح.",
  decisionsBody:
    "يحفظ السجل الخلاف والمراجعة. لا تأتي قيمة نموذج الذكاء المزدوج من الموافقة السريعة، بل من تحسين القرار.",
  decisionLabels: ["البداية", "الاختبار", "النتيجة"],
  decisions: [
    {
      label: "الاسم",
      initial: "العثور على كلمة قديمة ذات رمز قوي.",
      challenge: "فصل المعنى الأوغاريتي الموثق عن تأويل البراند الحديث.",
      outcome:
        "أصبح QIDMU الاسم المعاصر، وأصبح 𐎖𐎄𐎎 ختم الأصل. وتجنب الموقع ادعاء وجود نطق أوغاريتي قديم واحد محسوم.",
    },
    {
      label: "الصورة",
      initial: "توليد عالم بصري كامل.",
      challenge:
        "لاحظ المؤسس أن الصورتين الأوليين تحملان ابتكارًا أكبر من تركيبة الحوكمة الحرفية.",
      outcome:
        "أصبحت الصورتان أولويتي المنزل والأصل. بقيت الثالثة للأوبن غراف، وأضيف أفق جديد كتأويل بصري معنّون.",
    },
    {
      label: "الحضور",
      initial: "إنشاء Landing Page قوية للشركة.",
      challenge:
        "يحتاج الحضور المؤسسي الحقيقي عمقًا من دون إظهار كل وجهة في مكان واحد.",
      outcome:
        "تحولت الصفحة إلى منصة متعددة المسارات بشريط جانبي وصفحات مستقلة للشركة والأنظمة والأصل والهوية والوثائق.",
    },
    {
      label: "التسليم",
      initial: "تجهيز موقع للإطلاق.",
      challenge:
        "يجب إثبات المصدر والإصدار من دون نشر موقع الشركة بالخطأ.",
      outcome:
        "تأسس تاريخ Git وحماية main وCI ناجح ونسخ Sites محفوظة، بينما بقي Pages ونشر الموقع معطلين.",
    },
  ],
  timelineKicker: "خط التأسيس",
  timelineTitle: "أربعة تواريخ. نظام واحد مترابط.",
  timeline: [
    {
      date: "26 تموز",
      title: "بدء الهوية",
      body: "اختيار QIDMU ووصول ختم الأصل والمونوجرام والصور الأولى والسرد الثنائي اللغة والموقع الأول إلى savepoint.",
    },
    {
      date: "27 تموز",
      title: "دخول انضباط الإطلاق",
      body: "توضيح الحوكمة ثنائية الذكاء وتحويل بوابات Stealth إلى Big Bang وخريطة الحضور الرقمي إلى قرارات صريحة.",
    },
    {
      date: "30 تموز",
      title: "اكتساب المنصة للعمق",
      body: "اكتمال ستة مسارات فعلية وقصة أصل موثقة وأصول متجهية وبيانات منظمة وتحكم إصدار وSites version 2.",
    },
    {
      date: "30 تموز",
      title: "قابلية تحقق المصدر",
      body: "وصول التاريخ الكامل إلى GitHub ونجاح CI وحماية main مع بقاء الاستضافة معطلة.",
    },
  ],
  artifactsKicker: "افحص المخرجات",
  artifactsTitle: "الدليل موزع عبر النظام.",
  artifacts: [
    ["/company", "الشركة", "الحوكمة والمسؤولية"],
    ["/systems", "الأنظمة", "بنية القدرات والتسليم"],
    ["/origin", "الأصل", "سجل تسمية موثق"],
    ["/identity", "الهوية", "الختم والمونوجرام والصورة والخط والصوت"],
    ["/docs", "الوثائق", "تعريفات تشغيل مُرقّمة"],
    ["https://github.com/3mmaruto/qidmu-web", "المستودع", "تاريخ Git وسجل CI"],
  ],
  boundaryKicker: "حدود الدليل",
  boundaryTitle: "ما الذي يثبته هذا، وما الذي لا يثبته.",
  proves: "يثبت هذا السجل",
  provesItems: [
    "تحويل قصد تأسيس غامض إلى هوية ونظام تشغيل متماسك.",
    "استخدام وكلاء متوازيين من دون تفتيت ملكية القرار.",
    "تصحيح السرد عندما يظهر دليل أقوى.",
    "حمل التصميم والكود والوثائق وCI وتحكم الإصدار كمسار تسليم واحد.",
  ],
  notProves: "لا يثبت هذا السجل بعد",
  notProvesItems: [
    "عائد عميل أو إيراد أو طلب سوق عام.",
    "سلوك إنتاجي تحت حمل مستخدمين حقيقي.",
    "تصفية علامة تجارية أو جاهزية كيان قانوني.",
    "إطلاقًا عامًا مكتملًا أو دومينًا أساسيًا مملوكًا.",
  ],
  closingKicker: "النتيجة",
  closingTitle: "أصبحت الشركة أول مخرج مسؤول لها.",
  closingBody:
    "الدليل 0001 انعكاسي عن قصد ومحدود عن قصد. يجب أن يغادر الدليل القادم نظام التأسيس ويخلق قيمة في سياق تشغيلي حقيقي آخر.",
  closingLink: "اقرأ الأنظمة التي نبنيها",
};

export function FoundingProofView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <article className={`route-page proof-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="proof-hero">
        <div className="proof-hero-number" aria-hidden="true">
          0001
        </div>
        <div className="proof-hero-copy">
          <PageEyebrow index="P1">{copy.eyebrow}</PageEyebrow>
          <h1>{copy.title}</h1>
          <p className="page-lede">{copy.lede}</p>
          <dl className="proof-hero-meta">
            {copy.meta.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <aside className="proof-disclosure">
            <span>{copy.disclosureLabel}</span>
            <p>{copy.disclosure}</p>
          </aside>
        </div>
        <div className="proof-hero-media">
          <Image
            src="/images/qidmu-genesis.png"
            alt={
              language === "ar"
                ? "البنية التأسيسية السوداء لـ QIDMU عند أفق أخضر"
                : "QIDMU's obsidian founding structure at a signal-green horizon"
            }
            fill
            priority
            sizes="(max-width: 960px) 100vw, 42vw"
          />
          <div className="proof-hero-media-shade" />
          <Image
            className="proof-hero-seal"
            src="/brand/qidmu-origin-seal-signal.svg"
            alt=""
            aria-hidden="true"
            width={420}
            height={132}
          />
          <span>GENESIS / EVIDENCE FRAME 0001</span>
        </div>
      </header>

      <nav className="proof-local-nav" aria-label={copy.tocLabel}>
        <span>{copy.tocLabel}</span>
        <div>
          {copy.toc.map(([href, label], index) => (
            <a href={`#${href}`} key={href}>
              <small>0{index + 1}</small>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section className="proof-brief" id="brief">
        <div>
          <span>{copy.statementLabel}</span>
          <p>{copy.statement}</p>
        </div>
        <div>
          <span>{copy.constraintLabel}</span>
          <ul>
            {copy.constraints.map((constraint) => (
              <li key={constraint}>{constraint}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-section proof-evidence-section" id="evidence">
        <SectionIntro
          kicker={copy.evidenceKicker}
          title={copy.evidenceTitle}
          body={copy.evidenceBody}
        />
        <div className="proof-metric-grid">
          {copy.metrics.map(([value, label, note]) => (
            <article key={label}>
              <strong>{value}</strong>
              <h3>{label}</h3>
              <p>{note}</p>
            </article>
          ))}
        </div>
        <div className="proof-ledger-intro">
          <p className="section-kicker">{copy.ledgerKicker}</p>
          <h3>{copy.ledgerTitle}</h3>
          <p>{copy.ledgerBody}</p>
        </div>
        <div className="proof-ledger">
          {copy.ledger.map((item) => {
            const content = (
              <>
                <span>{item.ref}</span>
                <strong>{item.claim}</strong>
                <p dir="auto">{item.evidence}</p>
                <small>{item.state}</small>
                {item.href ? <i aria-hidden="true">↗</i> : null}
              </>
            );

            return item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                key={item.ref}
              >
                {content}
              </a>
            ) : (
              <div key={item.ref}>{content}</div>
            );
          })}
        </div>
      </section>

      <section className="content-section proof-system-section" id="trace">
        <SectionIntro
          kicker={copy.systemKicker}
          title={copy.systemTitle}
          body={copy.systemBody}
        />
        <ol className="proof-trace">
          {copy.trace.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <div>
                <small>{step.role}</small>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section decision-ledger-section" id="decisions">
        <SectionIntro
          kicker={copy.decisionsKicker}
          title={copy.decisionsTitle}
          body={copy.decisionsBody}
        />
        <div className="decision-ledger">
          {copy.decisions.map((decision, index) => (
            <article key={decision.label}>
              <span>0{index + 1}</span>
              <h3>{decision.label}</h3>
              <div>
                <small>{copy.decisionLabels[0]}</small>
                <p>{decision.initial}</p>
              </div>
              <div>
                <small>{copy.decisionLabels[1]}</small>
                <p>{decision.challenge}</p>
              </div>
              <div>
                <small>{copy.decisionLabels[2]}</small>
                <p>{decision.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section proof-timeline-section" id="timeline">
        <SectionIntro
          kicker={copy.timelineKicker}
          title={copy.timelineTitle}
        />
        <ol className="proof-timeline">
          {copy.timeline.map((event, index) => (
            <li key={`${event.date}-${event.title}`}>
              <span>0{index + 1}</span>
              <time>{event.date}</time>
              <div>
                <h3>{event.title}</h3>
                <p>{event.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section proof-artifact-section" id="artifacts">
        <SectionIntro
          kicker={copy.artifactsKicker}
          title={copy.artifactsTitle}
        />
        <div className="artifact-index">
          {copy.artifacts.map(([href, title, description], index) => {
            const external = href.startsWith("http");
            const content = (
              <>
                <span>0{index + 1}</span>
                <strong>{title}</strong>
                <p>{description}</p>
                <i aria-hidden="true">↗</i>
              </>
            );
            return external ? (
              <a href={href} target="_blank" rel="noreferrer" key={href}>
                {content}
              </a>
            ) : (
              <Link href={href} key={href}>
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="content-section proof-boundary-section" id="boundary">
        <SectionIntro
          kicker={copy.boundaryKicker}
          title={copy.boundaryTitle}
        />
        <div className="proof-boundary-grid">
          <article>
            <span>{copy.proves}</span>
            <ul>
              {copy.provesItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <span>{copy.notProves}</span>
            <ul>
              {copy.notProvesItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="proof-closing">
        <div className="proof-closing-mark ugaritic" aria-hidden="true">
          𐎖
        </div>
        <PageEyebrow index="RESULT">{copy.closingKicker}</PageEyebrow>
        <h2>{copy.closingTitle}</h2>
        <p>{copy.closingBody}</p>
        <ArrowLink href="/systems">{copy.closingLink}</ArrowLink>
      </section>
    </article>
  );
}
