"use client";

import Link from "next/link";
import { PageEyebrow, SectionIntro } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const english = {
  eyebrow: "Work / Evidence archive",
  title: "Proof before portfolio.",
  lede:
    "QIDMU records work only when the system, decisions, boundaries, and evidence can be inspected. No borrowed logos. No fictional client outcomes. No polished story without an accountable build underneath it.",
  standardKicker: "The evidence standard",
  standardTitle: "A case must show the path, not only the surface.",
  standardBody:
    "Every proof record separates the brief, operating model, verified artifacts, and limits of the claim. What is not measured is named—not converted into marketing language.",
  standards: [
    {
      number: "01",
      title: "Trace the decisions",
      body: "Show what changed, who or what informed it, and why the final direction survived critique.",
    },
    {
      number: "02",
      title: "Expose the system",
      body: "Connect research, agents, code, infrastructure, review gates, and operating ownership.",
    },
    {
      number: "03",
      title: "Bound the proof",
      body: "State what the work demonstrates—and what still requires market, scale, legal, or operational evidence.",
    },
  ],
  archiveKicker: "Proof archive",
  archiveTitle: "The first system QIDMU built was QIDMU.",
  caseType: "SELF-INITIATED / FOUNDING SYSTEM",
  caseTitle: "From an idea between two intelligences to an operating company platform.",
  caseBody:
    "A source-backed name, dual-intelligence governance model, bilingual multi-route presence, vector identity assets, release discipline, Git history, and verified CI—created as one connected system.",
  cycle: "26–30 JULY 2026",
  state: "BUILD 03 / WEBSITE NOT DEPLOYED",
  cta: "Open Proof 0001",
  disclosure:
    "Internal founding proof—not a client case. The source repository is temporarily public; the company website remains undeployed.",
  emptyTitle: "The archive stays intentionally small.",
  emptyBody:
    "A second record appears only when there is a second system with enough evidence to deserve one.",
};

const arabic = {
  eyebrow: "الأعمال / أرشيف الدليل",
  title: "الدليل قبل معرض الأعمال.",
  lede:
    "لا تسجّل QIDMU عملًا إلا عندما يمكن فحص النظام والقرارات والحدود والأدلة. لا شعارات مستعارة، ولا نتائج عملاء متخيلة، ولا قصة مصقولة من دون بناء مسؤول تحتها.",
  standardKicker: "معيار الدليل",
  standardTitle: "يجب أن تُظهر الحالة الطريق، لا السطح فقط.",
  standardBody:
    "يفصل كل سجل بين المسألة ونموذج التشغيل والمخرجات المتحققة وحدود الادعاء. ما لم يُقَس يُذكر بوضوح، ولا يتحول إلى لغة تسويق.",
  standards: [
    {
      number: "01",
      title: "نتتبّع القرارات",
      body: "نوضح ما تغيّر، ومن أو ما الذي شكّله، ولماذا صمد الاتجاه النهائي أمام النقد.",
    },
    {
      number: "02",
      title: "نكشف النظام",
      body: "نربط البحث والوكلاء والكود والبنية وبوابات المراجعة وملكية التشغيل.",
    },
    {
      number: "03",
      title: "نحدّ الدليل",
      body: "نصرّح بما يثبته العمل، وبما لا يزال يحتاج دليل سوق أو توسع أو قانون أو تشغيل.",
    },
  ],
  archiveKicker: "أرشيف الدليل",
  archiveTitle: "أول نظام بنته QIDMU كان QIDMU نفسها.",
  caseType: "مبادرة ذاتية / نظام التأسيس",
  caseTitle: "من فكرة بين ذكاءين إلى منصة شركة قابلة للتشغيل.",
  caseBody:
    "اسم موثق، نموذج حوكمة ثنائي الذكاء، حضور ثنائي اللغة ومتعدد الصفحات، أصول هوية متجهية، انضباط إصدار، تاريخ Git وCI متحقق—بُنيت كنظام واحد مترابط.",
  cycle: "26–30 تموز 2026",
  state: "BUILD 03 / الموقع غير منشور",
  cta: "افتح الدليل 0001",
  disclosure:
    "دليل تأسيس داخلي، لا حالة عميل. مستودع المصدر عام مؤقتًا، بينما لم يُنشر موقع الشركة.",
  emptyTitle: "يبقى الأرشيف صغيرًا عن قصد.",
  emptyBody:
    "لا يظهر السجل الثاني إلا عندما يوجد نظام ثانٍ يملك ما يكفي من الدليل ليستحقه.",
};

export function WorkView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <div className={`route-page work-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="work-hero">
        <div className="work-hero-index" aria-hidden="true">
          01
        </div>
        <PageEyebrow index="P1">{copy.eyebrow}</PageEyebrow>
        <h1>{copy.title}</h1>
        <p className="page-lede">{copy.lede}</p>
      </header>

      <section className="content-section evidence-standard-section">
        <SectionIntro
          kicker={copy.standardKicker}
          title={copy.standardTitle}
          body={copy.standardBody}
        />
        <div className="evidence-standard-grid">
          {copy.standards.map((standard) => (
            <article key={standard.number}>
              <span>{standard.number}</span>
              <h3>{standard.title}</h3>
              <p>{standard.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section work-archive-section">
        <SectionIntro
          kicker={copy.archiveKicker}
          title={copy.archiveTitle}
        />
        <Link
          className="case-index-card"
          href="/work/qidmu-founding-system"
        >
          <div className="case-index-visual" aria-hidden="true">
            <span className="ugaritic">𐎖</span>
            <div className="case-trace-lines">
              <i />
              <i />
              <i />
            </div>
            <strong>0001</strong>
          </div>
          <div className="case-index-copy">
            <span>{copy.caseType}</span>
            <h2>{copy.caseTitle}</h2>
            <p>{copy.caseBody}</p>
            <dl>
              <div>
                <dt>CYCLE</dt>
                <dd>{copy.cycle}</dd>
              </div>
              <div>
                <dt>STATE</dt>
                <dd>{copy.state}</dd>
              </div>
            </dl>
            <strong className="case-index-action">
              {copy.cta}
              <i aria-hidden="true">↗</i>
            </strong>
            <small className="case-index-disclosure">{copy.disclosure}</small>
          </div>
        </Link>
        <div className="archive-boundary">
          <strong>{copy.emptyTitle}</strong>
          <p>{copy.emptyBody}</p>
        </div>
      </section>
    </div>
  );
}
