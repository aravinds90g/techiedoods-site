import Link from "next/link";
import Arrow from "./Arrow";

const MODELS = [
  {
    num: "01",
    title: "Project delivery",
    line: "A scoped outcome with a fixed finish line.",
    body: "Best when the problem is defined and the deadline is real. We shape, commit to milestones, and hand over a running product.",
    meta: ["Fixed scope", "Milestones", "Handoff"],
    className: "",
  },
  {
    num: "02",
    title: "Dedicated team",
    line: "An embedded squad that moves with your roadmap.",
    body: "Best for evolving products that need sustained capacity. A cross-functional team works in your tools and rituals.",
    meta: ["Monthly", "Flex scope", "Embedded"],
    className: "model-card--blue",
  },
  {
    num: "03",
    title: "Staff augmentation",
    line: "A specialist, in your process, from day one.",
    body: "Best for a specific gap with a strong internal lead. Senior people join your team and follow your direction.",
    meta: ["Monthly", "Your process", "Individual"],
    className: "",
  },
] as const;

export default function HomeModels() {
  return (
    <section className="h-section home-models" aria-labelledby="home-models-title">
      <div className="home-shell">
        <div className="home-models-head">
          <div>
            <p className="p-eyebrow">Partners / Three models</p>
            <h2 className="p-h2" id="home-models-title">
              Three ways in.
              <br />
              <em>One standard.</em>
            </h2>
          </div>
          <div className="home-models-intro">
            <p className="p-body">
              The right engagement depends on how much is defined and who needs to own
              the outcome. If two models look equal, the tie breaks on accountability.
            </p>
            <Link className="p-textlink" href="/partners">
              Compare the models
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="model-grid home-model-grid">
          {MODELS.map((model) => (
            <article className={`model-card ${model.className}`} key={model.num}>
              <span className="home-model-visual" aria-hidden="true">
                <span className="home-model-ring" />
                <span className="home-model-index">{model.num}</span>
              </span>
              <span className="model-num">{model.num}</span>
              <h3>{model.title}</h3>
              <p className="model-line">{model.line}</p>
              <p className="model-body">{model.body}</p>
              <div className="model-meta">
                {model.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <Link className="model-link" href="/contact">
                Talk through this model
                <Arrow />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
