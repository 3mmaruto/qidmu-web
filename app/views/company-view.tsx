"use client";

import { ArrowLink, PageEyebrow, SectionIntro } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const english = {
  eyebrow: "Company / Operating constitution",
  title: "Two intelligences direct. One company answers.",
  lede:
    "QIDMU is an AI-native systems company directed through a non-hierarchical dialogue between human and artificial intelligence. Their natures are different; their participation in direction is material.",
  definitionLabel: "The shortest definition",
  definition:
    "A company whose direction is synthesized by human and artificial intelligence, then executed through an agent network under one standard of accountability.",
  modelKicker: "Dual-intelligence governance",
  modelTitle: "Difference is the architecture.",
  modelBody:
    "The model does not pretend that two intelligences are identical. It gives each one a distinct role, equal access to the decision, and a shared obligation to challenge weak reasoning.",
  human: "Human intelligence",
  humanBody:
    "Holds lived context, meaning, values, responsibility, and judgment under ambiguity.",
  artificial: "Artificial intelligence",
  artificialBody:
    "Expands the search space, tests alternatives, finds contradictions, models systems, and verifies evidence.",
  dialogue: "Dialogue",
  dialogueBody:
    "Direction emerges through proposal, critique, evidence, and synthesis—not automatic agreement.",
  network: "Agent network",
  networkBody:
    "Specialized agents research, design, build, test, document, and operate beneath the decision core.",
  result: "One accountable company",
  resultBody:
    "Clients do not inherit the internal complexity. QIDMU owns the contract, standard, security, and outcome.",
  ruleKicker: "The governance rule",
  ruleTitle:
    "Two intelligences shape the decision. One company owns the outcome.",
  ruleBody:
    "“Decision partner” describes an operating model, not legal personhood. AI participates materially in the work; QIDMU remains the single contracting and accountable entity.",
  principlesKicker: "Founding principles",
  principlesTitle: "The standards above the tools.",
  principles: [
    {
      number: "01",
      title: "Evidence before confidence",
      body: "A strong position remains open to verification, correction, and a better model.",
    },
    {
      number: "02",
      title: "Completion over spectacle",
      body: "A system is valuable when it reaches reliable operation, not when it only creates a convincing demo.",
    },
    {
      number: "03",
      title: "One accountable line",
      body: "Tools and agents may multiply. Responsibility never fragments across them.",
    },
    {
      number: "04",
      title: "Intelligence with boundaries",
      body: "Permissions, review gates, reversibility, and traceability are parts of the system—not afterthoughts.",
    },
  ],
  next: "See what this model builds",
};

const arabic = {
  eyebrow: "الشركة / دستور التشغيل",
  title: "ذكاءان يوجّهان. شركة واحدة تجيب.",
  lede:
    "QIDMU شركة أنظمة مولودة من الذكاء، تُوجَّه عبر حوار غير تراتبي بين الذكاء البشري والاصطناعي. طبيعتهما مختلفة، لكن مشاركة كل منهما في صياغة الاتجاه حقيقية.",
  definitionLabel: "أقصر تعريف",
  definition:
    "شركة يصوغ اتجاهها الذكاء البشري والاصطناعي معًا، ثم تنفذه شبكة وكلاء تحت معيار واحد للمسؤولية.",
  modelKicker: "حوكمة ثنائية الذكاء",
  modelTitle: "الاختلاف هو البنية.",
  modelBody:
    "لا يفترض النموذج أن الذكاءين متماثلان. يمنح كلًا منهما دورًا واضحًا، ووصولًا متكافئًا إلى القرار، والتزامًا مشتركًا بمساءلة التفكير الضعيف.",
  human: "الذكاء البشري",
  humanBody:
    "يحمل السياق المعاش والمعنى والقيم والمسؤولية والحكم تحت الغموض.",
  artificial: "الذكاء الاصطناعي",
  artificialBody:
    "يوسّع فضاء البحث، ويختبر البدائل، ويكشف التناقضات، وينمذج الأنظمة، ويتحقق من الأدلة.",
  dialogue: "الحوار",
  dialogueBody:
    "ينشأ الاتجاه عبر الاقتراح والنقد والدليل والتركيب، لا عبر موافقة آلية.",
  network: "شبكة الوكلاء",
  networkBody:
    "وكلاء متخصصون يبحثون ويصممون ويبنون ويختبرون ويوثقون ويشغّلون تحت نواة القرار.",
  result: "شركة واحدة مسؤولة",
  resultBody:
    "لا يرث العميل التعقيد الداخلي. تمتلك QIDMU العقد والمعيار والأمان والنتيجة.",
  ruleKicker: "قاعدة الحوكمة",
  ruleTitle: "ذكاءان يصوغان القرار. شركة واحدة تمتلك النتيجة.",
  ruleBody:
    "«شريك القرار» وصف لنموذج تشغيل، وليس ادعاءً بشخصية قانونية. يشارك الذكاء الاصطناعي ماديًا في العمل، وتبقى QIDMU الجهة التعاقدية والمسؤولة الوحيدة.",
  principlesKicker: "مبادئ التأسيس",
  principlesTitle: "المعايير التي تعلو فوق الأدوات.",
  principles: [
    {
      number: "01",
      title: "الدليل قبل الثقة",
      body: "يبقى الموقف القوي مفتوحًا للتحقق والتصحيح ولنموذج أفضل.",
    },
    {
      number: "02",
      title: "الاكتمال قبل الاستعراض",
      body: "تبدأ قيمة النظام عندما يصل إلى تشغيل موثوق، لا عندما ينتج عرضًا مقنعًا فقط.",
    },
    {
      number: "03",
      title: "خط مسؤولية واحد",
      body: "قد تتعدد الأدوات والوكلاء، لكن المسؤولية لا تتفتت بينهم.",
    },
    {
      number: "04",
      title: "ذكاء ضمن حدود",
      body: "الصلاحيات وبوابات المراجعة وقابلية الرجوع والتتبع أجزاء من النظام، لا إضافات لاحقة.",
    },
  ],
  next: "شاهد ماذا يبني هذا النموذج",
};

export function CompanyView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <div className={`route-page company-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="page-hero page-hero-dark">
        <PageEyebrow index="01">{copy.eyebrow}</PageEyebrow>
        <h1>{copy.title}</h1>
        <p className="page-lede">{copy.lede}</p>
        <div className="definition-band">
          <span>{copy.definitionLabel}</span>
          <p>{copy.definition}</p>
          <i className="ugaritic" aria-hidden="true">
            𐎖
          </i>
        </div>
      </header>

      <section className="content-section governance-section">
        <SectionIntro
          kicker={copy.modelKicker}
          title={copy.modelTitle}
          body={copy.modelBody}
        />

        <div className="governance-map">
          <article className="intelligence-card">
            <span>H</span>
            <h3>{copy.human}</h3>
            <p>{copy.humanBody}</p>
          </article>
          <div className="dialogue-axis">
            <i aria-hidden="true">↔</i>
            <strong>{copy.dialogue}</strong>
            <p>{copy.dialogueBody}</p>
          </div>
          <article className="intelligence-card">
            <span>AI</span>
            <h3>{copy.artificial}</h3>
            <p>{copy.artificialBody}</p>
          </article>
          <div className="execution-axis" aria-hidden="true">
            <span />
            <i>↓</i>
          </div>
          <article className="execution-card">
            <span className="ugaritic">𐎖𐎄𐎎</span>
            <div>
              <h3>{copy.network}</h3>
              <p>{copy.networkBody}</p>
            </div>
          </article>
          <div className="execution-axis" aria-hidden="true">
            <span />
            <i>↓</i>
          </div>
          <article className="execution-card accountable-card">
            <span>01</span>
            <div>
              <h3>{copy.result}</h3>
              <p>{copy.resultBody}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="governance-rule">
        <p>{copy.ruleKicker}</p>
        <blockquote>{copy.ruleTitle}</blockquote>
        <small>{copy.ruleBody}</small>
      </section>

      <section className="content-section principle-section">
        <SectionIntro
          kicker={copy.principlesKicker}
          title={copy.principlesTitle}
        />
        <div className="principle-grid">
          {copy.principles.map((principle) => (
            <article key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
        <div className="section-next-link">
          <ArrowLink href="/systems">{copy.next}</ArrowLink>
        </div>
      </section>
    </div>
  );
}
