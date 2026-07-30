"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLink, PageEyebrow, SectionIntro } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const english = {
  eyebrow: "Founding state / Damascus · Worldwide",
  tagline: "Ahead, made real.",
  intro:
    "QIDMU is an AI-native systems company. Human and artificial intelligence form its decision core; a specialized agent network turns direction into products, systems, and businesses that operate in the real world.",
  primary: "Enter the company",
  secondary: "Read the origin",
  imageNote: "THE CREATION POINT / TWO INTELLIGENCES · ONE DECISION CORE",
  record: ["Founded", "State", "Direction"],
  values: ["26 July 2026", "Launch build / 03", "East → Ahead"],
  portalKicker: "A presence with depth",
  portalTitle: "One company. Multiple layers of proof.",
  portalBody:
    "The overview stays clear. The reasoning, operating model, and identity live in dedicated places—connected, but never crowded into one page.",
  portals: [
    {
      index: "01",
      title: "The company",
      body: "The dual-intelligence core, its governance rule, and the single line of accountability.",
      href: "/company",
      action: "How QIDMU is directed",
    },
    {
      index: "02",
      title: "The systems",
      body: "AI-native products, agentic operations, cloud foundations, and business architecture.",
      href: "/systems",
      action: "What QIDMU builds",
    },
    {
      index: "03",
      title: "The origin",
      body: "An ancient Syrian direction carried into a contemporary name—with fact separated from interpretation.",
      href: "/origin",
      action: "Why QIDMU",
    },
  ],
  thesisKicker: "The operating thesis",
  thesisTitle: "Intelligence becomes valuable when it owns the path to operation.",
  thesisBody:
    "We do not present AI as a decorative feature or a detached advisory layer. It participates in analysis, alternatives, critique, and synthesis. The company remains accountable for every decision it turns into reality.",
  human: "Human intelligence",
  humanBody: "Meaning · context · values · judgment",
  artificial: "Artificial intelligence",
  artificialBody: "Analysis · alternatives · simulation · challenge",
  core: "Shared decision core",
  coreBody: "Dialogue · contest · synthesis · direction",
  proofKicker: "Evidence / Proof 0001",
  proofTitle: "The company was the first system.",
  proofBody:
    "QIDMU applied its operating model to its own formation. The record exposes the decisions, artifacts, release controls, and limits of the proof—without inventing a client outcome.",
  proofMetrics: [
    ["08", "Founding commits"],
    ["02", "Saved releases"],
    ["00", "Website deployments"],
  ],
  proofLink: "Inspect the founding proof",
  finalKicker: "Founding record / 0001",
  finalTitle: "The core is live.",
  finalBody:
    "The next system begins in dialogue—then moves through agents, code, cloud, evidence, and operation.",
  finalLink: "Read the operating model",
};

const arabic = {
  eyebrow: "حالة التأسيس / دمشق · العالم",
  tagline: "نصنع ما يأتي، الآن.",
  intro:
    "QIDMU شركة أنظمة مولودة من الذكاء. يشكّل الذكاء البشري والاصطناعي نواة قرارها، وتحول شبكة من الوكلاء المتخصصين هذا الاتجاه إلى منتجات وأنظمة وأعمال تعمل في العالم الحقيقي.",
  primary: "ادخل إلى الشركة",
  secondary: "اقرأ أصل الاسم",
  imageNote: "نقطة الخلق / ذكاءان · نواة قرار واحدة",
  record: ["التأسيس", "الحالة", "الاتجاه"],
  values: ["26 تموز 2026", "نسخة إطلاق / 03", "الشرق ← الأمام"],
  portalKicker: "حضور له عمق",
  portalTitle: "شركة واحدة. طبقات متعددة من الدليل.",
  portalBody:
    "تبقى النظرة العامة واضحة، بينما تعيش طريقة التفكير ونموذج التشغيل والهوية في أماكن مخصصة؛ مترابطة من دون أن تتكدس في صفحة واحدة.",
  portals: [
    {
      index: "01",
      title: "الشركة",
      body: "نواة الذكاء المزدوج، قاعدة حوكمتها، وخط المسؤولية الواحد.",
      href: "/company",
      action: "كيف تُوجَّه QIDMU",
    },
    {
      index: "02",
      title: "الأنظمة",
      body: "منتجات AI-native، عمليات وكيلية، أسس سحابية، وهندسة أعمال.",
      href: "/systems",
      action: "ماذا تبني QIDMU",
    },
    {
      index: "03",
      title: "الأصل",
      body: "اتجاه من سوريا القديمة انتقل إلى اسم معاصر، مع فصل الحقيقة عن التأويل.",
      href: "/origin",
      action: "لماذا QIDMU",
    },
  ],
  thesisKicker: "فرضية التشغيل",
  thesisTitle: "تبدأ قيمة الذكاء عندما يمتلك الطريق حتى التشغيل.",
  thesisBody:
    "لا نقدّم الذكاء الاصطناعي كميزة تجميلية أو طبقة استشارة منفصلة. يشارك في التحليل والبدائل والنقد والتركيب، وتبقى الشركة مسؤولة عن كل قرار تحوله إلى واقع.",
  human: "الذكاء البشري",
  humanBody: "المعنى · السياق · القيم · الحكم",
  artificial: "الذكاء الاصطناعي",
  artificialBody: "التحليل · البدائل · المحاكاة · الاختبار",
  core: "نواة القرار المشتركة",
  coreBody: "الحوار · المساءلة · التركيب · الاتجاه",
  proofKicker: "الدليل / 0001",
  proofTitle: "كانت الشركة أول نظام.",
  proofBody:
    "طبّقت QIDMU نموذج تشغيلها على تأسيسها. يكشف السجل القرارات والمخرجات وضوابط الإصدار وحدود الدليل، من دون اختلاق نتيجة لعميل.",
  proofMetrics: [
    ["08", "commits تأسيسية"],
    ["02", "إصداران محفوظان"],
    ["00", "نشر للموقع"],
  ],
  proofLink: "افحص دليل التأسيس",
  finalKicker: "سجل التأسيس / 0001",
  finalTitle: "النواة حيّة.",
  finalBody:
    "يبدأ النظام القادم بحوار، ثم يعبر الوكلاء والكود والسحابة والدليل حتى يصل إلى التشغيل.",
  finalLink: "اقرأ نموذج التشغيل",
};

export function HomeView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <div className={`route-page home-page ${language === "ar" ? "is-arabic" : ""}`}>
      <section className="home-hero">
        <div className="home-hero-media">
          <Image
            src="/images/qidmu-genesis.png"
            alt={
              language === "ar"
                ? "بنية سوداء معدنية عند ضوء فجر أخضر، الصورة التأسيسية لـ QIDMU"
                : "An obsidian mineral structure at a chartreuse dawn, QIDMU's genesis image"
            }
            fill
            priority
            sizes="(max-width: 760px) 100vw, calc(100vw - 276px)"
          />
          <div className="home-hero-shade" />
          <div className="hero-coordinate-grid" aria-hidden="true" />
        </div>

        <div className="home-hero-copy">
          <PageEyebrow index="NOW">{copy.eyebrow}</PageEyebrow>
          <div className="home-title-lockup">
            <h1>QIDMU</h1>
            <span className="ugaritic" aria-label="QDM in Ugaritic">
              𐎖𐎄𐎎
            </span>
          </div>
          <p className="display-tagline">{copy.tagline}</p>
          <p className="hero-intro">{copy.intro}</p>
          <div className="hero-actions">
            <Link className="primary-action" href="/company">
              <span>{copy.primary}</span>
              <i aria-hidden="true">↗</i>
            </Link>
            <ArrowLink href="/origin">{copy.secondary}</ArrowLink>
          </div>
        </div>

        <p className="hero-image-note">{copy.imageNote}</p>

        <dl className="founding-strip">
          {copy.record.map((label, index) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{copy.values[index]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="content-section portal-section">
        <SectionIntro
          kicker={copy.portalKicker}
          title={copy.portalTitle}
          body={copy.portalBody}
        />
        <div className="portal-grid">
          {copy.portals.map((portal) => (
            <Link className="portal-card" href={portal.href} key={portal.index}>
              <span>{portal.index}</span>
              <div>
                <h3>{portal.title}</h3>
                <p>{portal.body}</p>
              </div>
              <strong>
                {portal.action}
                <i aria-hidden="true">↗</i>
              </strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section thesis-section">
        <SectionIntro
          kicker={copy.thesisKicker}
          title={copy.thesisTitle}
          body={copy.thesisBody}
        />
        <div className="core-equation" aria-label={copy.core}>
          <article>
            <span>H</span>
            <div>
              <h3>{copy.human}</h3>
              <p>{copy.humanBody}</p>
            </div>
          </article>
          <i className="equation-mark" aria-hidden="true">
            ×
          </i>
          <article>
            <span>AI</span>
            <div>
              <h3>{copy.artificial}</h3>
              <p>{copy.artificialBody}</p>
            </div>
          </article>
          <i className="equation-mark" aria-hidden="true">
            →
          </i>
          <article className="core-result">
            <span className="ugaritic">𐎖</span>
            <div>
              <h3>{copy.core}</h3>
              <p>{copy.coreBody}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="home-proof-feature">
        <div className="home-proof-seal ugaritic" aria-hidden="true">
          𐎖𐎄𐎎
        </div>
        <div className="home-proof-copy">
          <PageEyebrow index="P1">{copy.proofKicker}</PageEyebrow>
          <h2>{copy.proofTitle}</h2>
          <p>{copy.proofBody}</p>
          <ArrowLink href="/work/qidmu-founding-system">
            {copy.proofLink}
          </ArrowLink>
        </div>
        <dl className="home-proof-metrics">
          {copy.proofMetrics.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="founding-callout">
        <div className="founding-watermark ugaritic" aria-hidden="true">
          𐎖
        </div>
        <PageEyebrow index="0001">{copy.finalKicker}</PageEyebrow>
        <h2>{copy.finalTitle}</h2>
        <p>{copy.finalBody}</p>
        <ArrowLink href="/work/qidmu-founding-system">{copy.finalLink}</ArrowLink>
      </section>
    </div>
  );
}
