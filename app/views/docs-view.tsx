"use client";

import { ArrowLink, PageEyebrow } from "../components/page-primitives";
import { useCopy, useLanguage } from "../components/language";

const english = {
  eyebrow: "Docs / Living company reference",
  title: "What QIDMU means—operationally.",
  lede:
    "A compact, versioned reference for the terms, rules, and delivery model behind the company. The public site tells the story; this page keeps the definitions exact.",
  version: "Reference 0.3",
  reviewed: "Reviewed 30 July 2026",
  status: "Founding build",
  toc: "On this page",
  tocItems: [
    ["definition", "Company definition"],
    ["model", "Operating model"],
    ["delivery", "Delivery gates"],
    ["terms", "Terminology"],
    ["release", "Release state"],
  ],
  sections: {
    definition: {
      kicker: "01 / Definition",
      title: "What is QIDMU?",
      body:
        "QIDMU is an AI-native systems company. Human and artificial intelligence synthesize direction inside a shared decision core. A specialized agent network executes beneath that core. QIDMU remains the single company accountable for contracts, security, quality, and outcomes.",
      note:
        "The phrase “dual-intelligence” describes how decisions are made. It does not assert that human and artificial intelligence are identical, interchangeable, or the same kind of legal actor.",
    },
    model: {
      kicker: "02 / Operating model",
      title: "How does the company move from thought to operation?",
      body:
        "The decision core sets purpose, constraints, priorities, and review gates. Agents receive bounded work, use authorized tools, produce evidence, and return results for verification. Accepted outputs move into product and cloud systems; measurements return to the core.",
      flow: [
        ["Direction", "Human × AI dialogue"],
        ["Decomposition", "Bounded agent work"],
        ["Execution", "Tools × code × cloud"],
        ["Verification", "Evidence × review gates"],
        ["Operation", "Outcome × measurement"],
      ],
    },
    delivery: {
      kicker: "03 / Delivery",
      title: "What are the four delivery gates?",
      body:
        "Frame establishes the real outcome. Model defines the system and its boundaries. Build ships the smallest complete production-quality version. Operate measures, hardens, and compounds it. Evidence is required at every transition.",
      gates: [
        ["Frame", "Outcome, users, value, constraints, proof"],
        ["Model", "Product, intelligence, data, loops, boundaries"],
        ["Build", "Smallest complete production system"],
        ["Operate", "Measurement, verification, hardening, learning"],
      ],
    },
    terms: {
      kicker: "04 / Terminology",
      title: "Terms with one intended meaning.",
      terms: [
        [
          "AI-native system",
          "A product or operation designed around intelligence as a core runtime layer, with evaluation and human control built into the architecture.",
        ],
        [
          "Agentic operation",
          "A bounded workflow in which software agents can use tools, maintain relevant state, take permitted actions, and verify progress toward completion.",
        ],
        [
          "Decision core",
          "The dialogue and synthesis layer where human and artificial intelligence materially shape company direction.",
        ],
        [
          "Agent network",
          "Specialized execution capacity beneath the decision core; it does not replace the company’s accountability.",
        ],
        [
          "Accountable result",
          "An outcome for which QIDMU owns the agreed standard, evidence, and responsibility.",
        ],
      ],
    },
    release: {
      kicker: "05 / Release state",
      title: "The website is held. Source visibility is disclosed.",
      body:
        "The current website has no deployment and no indexing. The GitHub source repository is temporarily public by founder-authorized exception, so its code and identity must be treated as exposed. A website preview, if needed, must be access-controlled and marked noindex. Public website launch begins only after identity clearance, domain ownership, security and accessibility review, legal readiness, and launch content are complete.",
      states: [
        ["LOCAL", "Build and verify in the shared workspace."],
        ["PREVIEW", "Protected review; no indexing; no announcement."],
        ["PUBLIC", "Canonical domain; sitemap; structured data; measured launch."],
      ],
    },
  },
  further: "Trace the historical source of the name",
};

const arabic = {
  eyebrow: "الوثائق / المرجع الحي للشركة",
  title: "ماذا تعني QIDMU—تشغيليًا.",
  lede:
    "مرجع مختصر ومُرقّم للمصطلحات والقواعد ونموذج التسليم خلف الشركة. يروي الموقع القصة، بينما تحفظ هذه الصفحة التعريفات بدقة.",
  version: "المرجع 0.3",
  reviewed: "رُوجع في 30 تموز 2026",
  status: "نسخة التأسيس",
  toc: "في هذه الصفحة",
  tocItems: [
    ["definition", "تعريف الشركة"],
    ["model", "نموذج التشغيل"],
    ["delivery", "بوابات التسليم"],
    ["terms", "المصطلحات"],
    ["release", "حالة الإصدار"],
  ],
  sections: {
    definition: {
      kicker: "01 / التعريف",
      title: "ما هي QIDMU؟",
      body:
        "QIDMU شركة أنظمة مولودة من الذكاء. يصوغ الذكاء البشري والاصطناعي الاتجاه داخل نواة قرار مشتركة، وتنفذ شبكة وكلاء متخصصة تحتها. تبقى QIDMU الشركة الوحيدة المسؤولة عن العقود والأمان والجودة والنتائج.",
      note:
        "يصف تعبير «ثنائية الذكاء» طريقة صنع القرار. لا يدّعي أن الذكاء البشري والاصطناعي متماثلان أو قابلان للاستبدال أو من النوع القانوني نفسه.",
    },
    model: {
      kicker: "02 / نموذج التشغيل",
      title: "كيف تنتقل الشركة من التفكير إلى التشغيل؟",
      body:
        "تضع نواة القرار الغاية والقيود والأولويات وبوابات المراجعة. يتلقى الوكلاء أعمالًا محددة، ويستخدمون أدوات مصرحًا بها، وينتجون أدلة، ويعيدون النتائج للتحقق. تنتقل المخرجات المقبولة إلى المنتج والسحابة، وتعود القياسات إلى النواة.",
      flow: [
        ["الاتجاه", "حوار الإنسان × AI"],
        ["التقسيم", "عمل وكيلي محدود"],
        ["التنفيذ", "أدوات × كود × سحابة"],
        ["التحقق", "دليل × بوابات مراجعة"],
        ["التشغيل", "نتيجة × قياس"],
      ],
    },
    delivery: {
      kicker: "03 / التسليم",
      title: "ما بوابات التسليم الأربع؟",
      body:
        "يحدد التأطير النتيجة الحقيقية. تصوغ النمذجة النظام وحدوده. يطلق البناء أصغر نسخة مكتملة بجودة إنتاجية. يقيس التشغيل النظام ويقوّيه ويراكم قيمته. الدليل مطلوب عند كل انتقال.",
      gates: [
        ["التأطير", "نتيجة ومستخدمون وقيمة وقيود ودليل"],
        ["النمذجة", "منتج وذكاء وبيانات وحلقات وحدود"],
        ["البناء", "أصغر نظام إنتاجي مكتمل"],
        ["التشغيل", "قياس وتحقق وتقوية وتعلّم"],
      ],
    },
    terms: {
      kicker: "04 / المصطلحات",
      title: "مصطلحات بمعنى مقصود واحد.",
      terms: [
        [
          "نظام AI-native",
          "منتج أو عملية يُصمم الذكاء فيها كطبقة تشغيل أساسية، مع تقييم وتحكم بشري مدمجين في البنية.",
        ],
        [
          "عملية وكيلية",
          "مسار محدود يستطيع فيه الوكلاء استخدام الأدوات وحفظ الحالة اللازمة وتنفيذ الأفعال المسموحة والتحقق من التقدم.",
        ],
        [
          "نواة القرار",
          "طبقة الحوار والتركيب التي يشارك فيها الذكاء البشري والاصطناعي فعليًا بصياغة الاتجاه.",
        ],
        [
          "شبكة الوكلاء",
          "قدرة تنفيذية متخصصة تحت نواة القرار، ولا تحل محل مسؤولية الشركة.",
        ],
        [
          "نتيجة مسؤولة",
          "نتيجة تمتلك QIDMU معيارها المتفق عليه ودليلها ومسؤوليتها.",
        ],
      ],
    },
    release: {
      kicker: "05 / حالة الإصدار",
      title: "الموقع محتفظ به. ظهور المصدر مُفصح عنه.",
      body:
        "لا يملك الموقع الحالي أي نشر أو فهرسة. مستودع GitHub عام مؤقتًا باستثناء وافق عليه المؤسس، ولذلك يُعامل الكود والهوية كمواد ظاهرة. إذا احتجنا Preview للموقع فيجب أن يكون محميًا وموسومًا noindex. لا يبدأ إطلاق الموقع العام إلا بعد حسم الهوية والدومين ومراجعة الأمان والإتاحة والجاهزية القانونية ومحتوى الإطلاق.",
      states: [
        ["LOCAL", "نبني ونتحقق داخل مساحة العمل المشتركة."],
        ["PREVIEW", "مراجعة محمية؛ بلا فهرسة أو إعلان."],
        ["PUBLIC", "دومين أساسي؛ sitemap؛ بيانات منظمة؛ إطلاق مقاس."],
      ],
    },
  },
  further: "تتبّع المصدر التاريخي للاسم",
};

export function DocsView() {
  const { language } = useLanguage();
  const copy = useCopy(english, arabic);

  return (
    <div className={`route-page docs-page ${language === "ar" ? "is-arabic" : ""}`}>
      <header className="docs-hero">
        <PageEyebrow index="05">{copy.eyebrow}</PageEyebrow>
        <h1>{copy.title}</h1>
        <p className="page-lede">{copy.lede}</p>
        <dl className="docs-meta">
          <div>
            <dt>VERSION</dt>
            <dd>{copy.version}</dd>
          </div>
          <div>
            <dt>STATE</dt>
            <dd>{copy.status}</dd>
          </div>
          <div>
            <dt>REVIEW</dt>
            <dd>{copy.reviewed}</dd>
          </div>
        </dl>
      </header>

      <div className="docs-layout">
        <aside className="docs-toc">
          <p>{copy.toc}</p>
          <nav aria-label={copy.toc}>
            {copy.tocItems.map(([href, label], index) => (
              <a href={`#${href}`} key={href}>
                <span>0{index + 1}</span>
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="docs-content">
          <section id="definition">
            <p className="docs-kicker">{copy.sections.definition.kicker}</p>
            <h2>{copy.sections.definition.title}</h2>
            <p>{copy.sections.definition.body}</p>
            <aside className="docs-note">
              <span>NOTE</span>
              <p>{copy.sections.definition.note}</p>
            </aside>
          </section>

          <section id="model">
            <p className="docs-kicker">{copy.sections.model.kicker}</p>
            <h2>{copy.sections.model.title}</h2>
            <p>{copy.sections.model.body}</p>
            <ol className="reference-flow">
              {copy.sections.model.flow.map(([label, value], index) => (
                <li key={label}>
                  <span>0{index + 1}</span>
                  <strong>{label}</strong>
                  <p>{value}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="delivery">
            <p className="docs-kicker">{copy.sections.delivery.kicker}</p>
            <h2>{copy.sections.delivery.title}</h2>
            <p>{copy.sections.delivery.body}</p>
            <div className="reference-table">
              {copy.sections.delivery.gates.map(([label, value], index) => (
                <div key={label}>
                  <span>0{index + 1}</span>
                  <strong>{label}</strong>
                  <p>{value}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="terms">
            <p className="docs-kicker">{copy.sections.terms.kicker}</p>
            <h2>{copy.sections.terms.title}</h2>
            <dl className="term-list">
              {copy.sections.terms.terms.map(([term, definition]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{definition}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="release">
            <p className="docs-kicker">{copy.sections.release.kicker}</p>
            <h2>{copy.sections.release.title}</h2>
            <p>{copy.sections.release.body}</p>
            <div className="release-states">
              {copy.sections.release.states.map(([state, description]) => (
                <article key={state}>
                  <span className={state.toLowerCase()}>{state}</span>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="docs-next">
            <ArrowLink href="/origin">{copy.further}</ArrowLink>
          </div>
        </div>
      </div>
    </div>
  );
}
