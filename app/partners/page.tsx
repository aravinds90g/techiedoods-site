import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PageShell from "@/components/PageShell";
import Ticker from "@/components/Ticker";
import { PageCTA, PageHero, SectionHead } from "@/components/PageKit";

export const metadata: Metadata = {
  title: "Partners — Techiedoods",
  description:
    "Three ways to work with Techiedoods: project delivery, a dedicated team, or staff augmentation. Compare the models honestly.",
  alternates: { canonical: "/partners" },
};

const MODELS = [
  {
    num: "01",
    title: "Project delivery",
    line: "A scoped outcome with a fixed finish line.",
    body: "We shape the work, commit to milestones, and deliver a runnable product with documentation. Best when the problem is defined and the deadline is real.",
    meta: ["Fixed scope", "Milestones", "Handoff"],
    className: "",
    cta: "Scope a project",
  },
  {
    num: "02",
    title: "Dedicated team",
    line: "An embedded squad that moves with your roadmap.",
    body: "A cross-functional team — product, design, engineering — working in your tools and rituals. Best for evolving products that need sustained capacity.",
    meta: ["Monthly", "Flex scope", "Embedded"],
    className: "model-card--blue",
    cta: "Build a team",
  },
  {
    num: "03",
    title: "Staff augmentation",
    line: "A specialist, in your process, from day one.",
    body: "Senior engineers, designers, or data people who join your team and take direction from your lead. Best for filling a specific gap without a long ramp.",
    meta: ["Monthly", "Your process", "Individual"],
    className: "",
    cta: "Fill a gap",
  },
];

const COMPARISON = [
  {
    label: "Best for",
    project: "A defined launch with a real deadline",
    team: "An evolving product that needs sustained capacity",
    augment: "A specific gap with a strong internal lead",
  },
  {
    label: "Scope",
    project: "Fixed, with a written change process",
    team: "Rolling, steered by your roadmap",
    augment: "Task-based, directed by your lead",
  },
  {
    label: "Team",
    project: "Cross-functional, led by Techiedoods",
    team: "Cross-functional, embedded in yours",
    augment: "Individual specialist",
  },
  {
    label: "Cadence",
    project: "Milestone demos and written status",
    team: "Your sprint cadence and rituals",
    augment: "Your team's cadence",
  },
  {
    label: "Handoff",
    project: "Runbook, tests, source, and a working session",
    team: "Continuous; you own the product throughout",
    augment: "Work product stays in your systems",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Send the shape",
    body: "A short brief: what you are building, the constraint that matters, and when it needs to be live.",
  },
  {
    num: "02",
    title: "Fit call — 30 min",
    body: "We ask what done looks like and who decides. You get a straight answer on whether we are the right team.",
  },
  {
    num: "03",
    title: "Written shape",
    body: "Scope, team, milestones, assumptions, and what we need from you. No surprises hidden in an SOW.",
  },
  {
    num: "04",
    title: "Start",
    body: "A kickoff, access, and a working demo in week one. The first release is small enough to be real.",
  },
];

export default function PartnersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Partners / Three models"
        title={
          <>
            Three ways in.
            <br />{" "}
            <em>One standard.</em>
          </>
        }
        lede="The right engagement depends on how much is defined, how fast you need to move, and who needs to own the outcome."
        actions={
          <>
            <Link className="p-btn p-btn--brand" href="/contact">
              Talk through a model
              <Arrow />
            </Link>
            <a className="p-btn" href="mailto:info@techiedoods.in">
              Email us
            </a>
          </>
        }
      />

      <Ticker
        label="Engagement models"
        items={[
          "Project delivery",
          "Dedicated team",
          "Staff augmentation",
          "One standard",
          "Written shape",
        ]}
      />

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="Engagement models"
            title={
              <>
                Pick by how
                <br />{" "}
                decisions get made.
              </>
            }
            body={
              <p>
                The model is not a rate card. It changes who owns the plan, how risk is
                shared, and what the finish line looks like. Start with accountability.
              </p>
            }
          />
          <div className="model-grid">
            {MODELS.map((model) => (
              <article className={`model-card ${model.className}`} key={model.num}>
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
                  {model.cta}
                  <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="Side by side"
            title="The honest comparison."
            body={
              <p>
                Read across the row that matters most to you. If two models look equally
                good, the tie usually breaks on who is accountable for the outcome.
              </p>
            }
          />
          <div className="compare-wrap">
            <table className="compare">
              <caption className="sr-only">
                Comparison of project delivery, dedicated team, and staff augmentation
              </caption>
              <thead>
                <tr>
                  <th scope="col">Decision</th>
                  <th scope="col">Project delivery</th>
                  <th scope="col">Dedicated team</th>
                  <th scope="col">Staff augmentation</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.project}</td>
                    <td>{row.team}</td>
                    <td>{row.augment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="Starting"
            title="Four steps to a fit call."
            body={
              <p>
                No procurement maze before a conversation. We will tell you early if the
                timing, budget, or problem is not a match.
              </p>
            }
          />
          <div className="flow">
            {STEPS.map((step) => (
              <article className="flow-step" key={step.num}>
                <span className="flow-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        kicker="Start with a conversation"
        title={
          <>
            Tell us who
            <br />{" "}
            decides.
          </>
        }
        body="Bring the constraint, the deadline, and the part you are unsure about. We will tell you which model fits — and whether we are the right team."
      />
    </PageShell>
  );
}
