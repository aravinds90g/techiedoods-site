import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PageShell from "@/components/PageShell";
import StackDiagram from "@/components/StackDiagram";
import Ticker from "@/components/Ticker";
import { PageCTA, PageHero, SectionHead } from "@/components/PageKit";

export const metadata: Metadata = {
  title: "Services — Techiedoods",
  description:
    "Product, engineering, data, and cloud under one team. Web, mobile, AI/ML, data science, cloud, design, automation, and management consulting.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  {
    num: "01",
    title: "Web engineering",
    body: "Sites, commerce, and internal tools that stay fast after launch — not just on the demo laptop.",
    tags: ["Next.js", "React", "CMS", "Commerce", "Accessibility"],
  },
  {
    num: "02",
    title: "Mobile products",
    body: "Native-feeling iOS and Android apps, with release pipelines that do not fight the team.",
    tags: ["React Native", "Expo", "Swift", "Kotlin"],
  },
  {
    num: "03",
    title: "AI & ML",
    body: "Assistants, retrieval, and decision support with evaluation, guardrails, and a human path built in.",
    tags: ["LLMs", "RAG", "Evals", "Python"],
  },
  {
    num: "04",
    title: "Data science",
    body: "Pipelines, models, and dashboards that answer a real question — and can be maintained by someone else.",
    tags: ["Analytics", "Forecasting", "ETL", "Experimentation"],
  },
  {
    num: "05",
    title: "Cloud & platform",
    body: "Architecture, migrations, and observability that lower the cost of running the thing you built.",
    tags: ["AWS", "GCP", "Terraform", "Observability"],
  },
  {
    num: "06",
    title: "Product design",
    body: "Research, interaction, and design systems that survive contact with engineering.",
    tags: ["UX", "UI", "Design systems", "Prototyping"],
  },
  {
    num: "07",
    title: "Automation",
    body: "Workflow and back-office automation that removes the copy-paste and keeps the accountability.",
    tags: ["Integrations", "Agents", "Ops"],
  },
  {
    num: "08",
    title: "Management consulting",
    body: "Roadmaps, operating models, and vendor decisions with delivery attached — not a deck and a handshake.",
    tags: ["Strategy", "Delivery", "Procurement"],
  },
];

const STEPS = [
  {
    num: "01",
    title: "Frame",
    body: "A week of questions, constraints, and a written definition of done. We make the ambiguous parts explicit before anyone builds.",
  },
  {
    num: "02",
    title: "Shape",
    body: "A prototype or technical spike that makes the risky part visible. Cheap to change now, expensive to discover later.",
  },
  {
    num: "03",
    title: "Build",
    body: "Weekly working demos, small releases, and decisions recorded where the code lives. No status-theatre.",
  },
  {
    num: "04",
    title: "Hand off",
    body: "Runbooks, tests, and a team that can operate it without us. The finish line is independence, not dependence.",
  },
];

const STACK = [
  ["Product", "React, Next.js, React Native, Expo, TypeScript"],
  ["Platform", "Node, Python, Go, Postgres, Redis"],
  ["Data & AI", "Python, Postgres, vector search, evaluation harnesses"],
  ["Cloud", "AWS, GCP, Terraform, Docker, Kubernetes"],
  ["Design", "Figma, design tokens, WCAG 2.2"],
];

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services / 15 capabilities"
        title={
          <>
            From first sketch to <em>steady state.</em>
          </>
        }
        lede="Product, engineering, data, and cloud under one team. We shape the work, build it, and stay through the unglamorous parts."
        actions={
          <>
            <Link className="p-btn p-btn--brand" href="/contact">
              Start a project
              <Arrow />
            </Link>
            <Link className="p-btn" href="/partners">
              How we engage
            </Link>
          </>
        }
      />

      <Ticker
        label="Capabilities"
        items={[
          "Web engineering",
          "Mobile products",
          "AI & ML",
          "Data science",
          "Cloud & platform",
          "Product design",
          "Automation",
          "Consulting",
        ]}
      />

      <section className="p-section" id="capabilities">
        <div className="p-section-inner">
          <SectionHead
            kicker="Capabilities"
            title={
              <>
                Eight ways we
                <br />{" "}
                get useful.
              </>
            }
            body={
              <>
                <p>
                  Most projects need more than one discipline. We assemble the smallest
                  team that can own the whole problem, then add specialists only where the
                  work earns it.
                </p>
                <p>
                  Every engagement starts with a written shape: outcomes, constraints,
                  decisions, and what happens after launch.
                </p>
              </>
            }
          />

          <div className="svc-grid">
            {SERVICES.map((service, index) => (
              <article className="svc-card" key={service.num}>
                <span
                  className={`svc-visual svc-visual--${(index % 4) + 1}`}
                  aria-hidden="true"
                >
                  <span className="svc-visual-ring" />
                  <span className="svc-visual-num">{service.num}</span>
                </span>
                <span className="svc-index">{service.num}</span>
                <div>
                  <h3 className="svc-title">{service.title}</h3>
                  <p className="p-body svc-body">{service.body}</p>
                  <div className="svc-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="Process"
            title={
              <>
                Small releases.
                <br />{" "}
                Visible decisions.
              </>
            }
            body={
              <p>
                A project should not be a black box that opens on launch day. You see the
                work every week, and you can change your mind while change is still cheap.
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

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="Toolkit"
            title="Boring where it counts."
            body={
              <p>
                We pick proven tools for the parts that must not fail, and spend invention
                on the parts that differentiate you. This is the current working set, not a
                religion.
              </p>
            }
          />
          <div className="stack-layout">
            <dl className="stack">
              {STACK.map(([label, value]) => (
                <div className="stack-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <StackDiagram />
          </div>
        </div>
      </section>

      <PageCTA
        kicker="Bring us the brief"
        title={
          <>
            The messy version
            <br />{" "}
            is fine.
          </>
        }
        body="Tell us what is stuck, what is due, and what you have already tried. We will reply with the right questions and a rough shape for the work."
      />
    </PageShell>
  );
}
