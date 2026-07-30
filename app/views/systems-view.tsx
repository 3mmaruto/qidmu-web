"use client";

import type { CSSProperties } from "react";
import { ArrowLink, PageEyebrow, SectionIntro } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const english = {
  eyebrow: "Systems / From direction to operation",
  title: "Build the intelligence into the system.",
  lede:
    "QIDMU creates digital products and operating systems in which intelligence, agents, data, and cloud infrastructure are designed together from the beginning.",
  capabilityKicker: "Capability field",
  capabilityTitle: "Four layers. One operating result.",
  capabilityBody:
    "Each layer can begin as a focused engagement. The advantage appears when they are designed as one system rather than four disconnected handoffs.",
  capabilities: [
    {
      number: "01",
      title: "AI-native products",
      body: "Products designed around intelligence as an operating layer—not a feature attached at the end.",
      detail: "Interaction · models · evaluation · human control",
    },
    {
      number: "02",
      title: "Agentic operations",
      body: "Tool-using workflows that research, decide within scope, act, verify, and move work to completion.",
      detail: "Orchestration · permissions · memory · observability",
    },
    {
      number: "03",
      title: "Cloud foundations",
      body: "Secure, scalable foundations across GCP and modern cloud platforms, shaped around the business they must run.",
      detail: "Compute · data · identity · reliability",
    },
    {
      number: "04",
      title: "Business architecture",
      body: "A valuable repeated action becomes a product, operating model, and business capable of compounding.",
      detail: "Value · workflow · economics · feedback loops",
    },
  ],
  stackKicker: "System architecture",
  stackTitle: "The company is built as a stack.",
  stackBody:
    "Strategy without execution is a document. Execution without direction is motion. QIDMU connects the layers and keeps evidence moving upward.",
  stack: [
    {
      label: "Direction core",
      value: "Human × AI",
      body: "Purpose, constraints, choices, and review gates.",
    },
    {
      label: "Agent network",
      value: "Research → Operate",
      body: "Specialized work, tool use, verification, and handoffs.",
    },
    {
      label: "Product + cloud",
      value: "Interface × Runtime",
      body: "Software, models, data, identity, security, and infrastructure.",
    },
    {
      label: "Operating outcome",
      value: "Value in the real world",
      body: "A measurable result owned by one company.",
    },
  ],
  methodKicker: "Delivery gates",
  methodTitle: "From ambiguity to a system that runs.",
  methodBody:
    "Every gate produces evidence and an explicit contract for the next. The sequence can move quickly; the proof cannot be skipped.",
  method: [
    {
      number: "01",
      title: "Frame",
      body: "Define the real outcome, users, value, constraints, and proof.",
    },
    {
      number: "02",
      title: "Model",
      body: "Design the product, intelligence, data, operating loops, and boundaries.",
    },
    {
      number: "03",
      title: "Build",
      body: "Ship the smallest complete system at production quality.",
    },
    {
      number: "04",
      title: "Operate",
      body: "Measure, verify, harden, learn, and compound the system.",
    },
  ],
  proof: "A demo can suggest possibility. Operation proves value.",
  next: "Inspect Proof 0001",
};

const arabic = {
  eyebrow: "الأنظمة / من الاتجاه إلى التشغيل",
  title: "نبني الذكاء داخل النظام.",
  lede:
    "تنشئ QIDMU منتجات رقمية وأنظمة تشغيل يُصمَّم فيها الذكاء والوكلاء والبيانات والبنية السحابية معًا منذ البداية.",
  capabilityKicker: "مجال القدرات",
  capabilityTitle: "أربع طبقات. نتيجة تشغيل واحدة.",
  capabilityBody:
    "يمكن أن تبدأ كل طبقة كمشروع مركز، لكن الميزة الحقيقية تظهر عندما تُصمم كنظام واحد بدل أربع عمليات تسليم منفصلة.",
  capabilities: [
    {
      number: "01",
      title: "منتجات AI-native",
      body: "منتجات يُبنى الذكاء في صميم تشغيلها، لا كميزة تُلصق في النهاية.",
      detail: "تفاعل · نماذج · تقييم · تحكم بشري",
    },
    {
      number: "02",
      title: "عمليات وكيلية",
      body: "مسارات تستخدم الأدوات لتبحث وتقرر ضمن النطاق وتنفذ وتتحقق حتى اكتمال العمل.",
      detail: "تنسيق · صلاحيات · ذاكرة · مراقبة",
    },
    {
      number: "03",
      title: "أسس سحابية",
      body: "أسس آمنة وقابلة للتوسع على GCP والمنصات الحديثة، مصممة حول العمل الذي ستديره.",
      detail: "حوسبة · بيانات · هوية · موثوقية",
    },
    {
      number: "04",
      title: "هندسة أعمال",
      body: "يتحول الفعل القيّم المتكرر إلى منتج ونموذج تشغيل وبيزنس قادر على التراكم.",
      detail: "قيمة · مسار عمل · اقتصاد · حلقات تعلم",
    },
  ],
  stackKicker: "بنية النظام",
  stackTitle: "الشركة مبنية كطبقات مترابطة.",
  stackBody:
    "الاستراتيجية بلا تنفيذ وثيقة، والتنفيذ بلا اتجاه حركة فقط. تربط QIDMU الطبقات وتعيد الدليل إلى الأعلى باستمرار.",
  stack: [
    {
      label: "نواة الاتجاه",
      value: "إنسان × AI",
      body: "الغاية والقيود والخيارات وبوابات المراجعة.",
    },
    {
      label: "شبكة الوكلاء",
      value: "بحث ← تشغيل",
      body: "عمل متخصص واستخدام أدوات وتحقق وتسليم منضبط.",
    },
    {
      label: "المنتج + السحابة",
      value: "واجهة × Runtime",
      body: "برمجيات ونماذج وبيانات وهوية وأمان وبنية تحتية.",
    },
    {
      label: "نتيجة التشغيل",
      value: "قيمة في العالم الحقيقي",
      body: "نتيجة قابلة للقياس تمتلك مسؤوليتها شركة واحدة.",
    },
  ],
  methodKicker: "بوابات التسليم",
  methodTitle: "من الغموض إلى نظام يعمل.",
  methodBody:
    "تنتج كل بوابة دليلًا وعقدًا واضحًا للتي تليها. يمكن للسلسلة أن تتحرك بسرعة، لكن لا يمكنها تجاوز البرهان.",
  method: [
    {
      number: "01",
      title: "نؤطّر",
      body: "نحدد النتيجة الحقيقية والمستخدمين والقيمة والقيود ودليل النجاح.",
    },
    {
      number: "02",
      title: "ننَمذج",
      body: "نصمم المنتج والذكاء والبيانات وحلقات التشغيل والحدود.",
    },
    {
      number: "03",
      title: "نبني",
      body: "نطلق أصغر نظام مكتمل بجودة إنتاجية.",
    },
    {
      number: "04",
      title: "نشغّل",
      body: "نقيس ونتحقق ونقوّي ونتعلم ونراكم قيمة النظام.",
    },
  ],
  proof: "العرض التجريبي يلمّح إلى الإمكان. التشغيل يثبت القيمة.",
  next: "افحص الدليل 0001",
};

export function SystemsView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <div className={`route-page systems-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="page-hero systems-hero">
        <div className="systems-watermark" aria-hidden="true">
          <span>AI</span>
          <span>AGENTS</span>
          <span>CLOUD</span>
          <span>BUSINESS</span>
        </div>
        <PageEyebrow index="02">{copy.eyebrow}</PageEyebrow>
        <h1>{copy.title}</h1>
        <p className="page-lede">{copy.lede}</p>
      </header>

      <section className="content-section capability-section">
        <SectionIntro
          kicker={copy.capabilityKicker}
          title={copy.capabilityTitle}
          body={copy.capabilityBody}
        />
        <div className="capability-field">
          {copy.capabilities.map((capability) => (
            <article key={capability.number}>
              <span>{capability.number}</span>
              <div className="capability-glyph" aria-hidden="true" />
              <h3>{capability.title}</h3>
              <p>{capability.body}</p>
              <small>{capability.detail}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section stack-section">
        <SectionIntro
          kicker={copy.stackKicker}
          title={copy.stackTitle}
          body={copy.stackBody}
        />
        <div className="system-stack">
          {copy.stack.map((layer, index) => (
            <article key={layer.label} style={{ "--layer": index } as CSSProperties}>
              <span>0{index + 1}</span>
              <strong>{layer.label}</strong>
              <h3>{layer.value}</h3>
              <p>{layer.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section method-section">
        <SectionIntro
          kicker={copy.methodKicker}
          title={copy.methodTitle}
          body={copy.methodBody}
        />
        <div className="method-track">
          {copy.method.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </article>
          ))}
        </div>
        <blockquote className="proof-line">{copy.proof}</blockquote>
        <div className="section-next-link">
          <ArrowLink href="/work/qidmu-founding-system">{copy.next}</ArrowLink>
        </div>
      </section>
    </div>
  );
}
