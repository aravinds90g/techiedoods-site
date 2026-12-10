import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PageShell from "@/components/PageShell";
import Ticker from "@/components/Ticker";
import { PageCTA, PageHero, SectionHead } from "@/components/PageKit";

export const metadata: Metadata = {
  title: "Company — Techiedoods",
  description:
    "Techiedoods is a Chennai-based product and technology studio. Small teams, senior people, visible decisions, and a handoff designed into the work.",
  alternates: { canonical: "/company" },
};

const PRINCIPLES = [
  {
    num: "01",
    title: "Outcomes before output",
    body: "A shipped feature is not the same as a solved problem. We define the change before we define the backlog, and we are willing to cut what does not move it.",
  },
  {
    num: "02",
    title: "Small teams, direct lines",
    body: "The people who scope the work are the people who do it. Fewer handoffs, fewer translations, and a shorter path between a question and an answer.",
  },
  {
    num: "03",
    title: "Boring where it counts",
    body: "We choose proven infrastructure for the parts that must not fail, and spend invention on the parts that actually differentiate you.",
  },
  {
    num: "04",
    title: "Document the handoff",
    body: "Every engagement ends with runbooks, tests, and a team that can keep going without us. Dependence is not a business model.",
  },
];

export default function CompanyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Company / Chennai → worldwide"
        title={
          <>
            Small by design.
            <br />{" "}
            <em>Broad by capability.</em>
          </>
        }
        lede="Techiedoods is a product and technology studio. We keep teams small, decisions close, and the work visible from the first week."
      />

      <Ticker
        label="Working principles"
        items={[
          "Small teams",
          "Senior people",
          "Written decisions",
          "Designed handoff",
          "Chennai → worldwide",
        ]}
      />

      <section className="p-section">
        <div className="p-section-inner">
          <div className="manifesto">
            <p className="p-kicker">Why we exist</p>
            <h2>
              We do not hand off.
              <br />{" "}
              We stay until it works.
            </h2>
            <div className="manifesto-copy">
              <p className="p-body">
                Most technology projects do not fail at the idea. They fail in the gap
                between the people who decided, the people who built, and the people who
                have to run it.
              </p>
              <p className="p-body">
                We organize around closing that gap. One accountable lead. Senior people in
                the room. A written trail. A handoff that is designed, not improvised.
              </p>
              <p className="p-body">
                The result is not a bigger team. It is a shorter distance between the
                problem and the person who can solve it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="p-statement">
        <div className="p-statement-inner">
          <p className="p-kicker p-kicker--light">The standard</p>
          <blockquote>
            “If the team that runs it cannot explain why it works, it is not finished.”
          </blockquote>
          <p className="p-statement-note">
            It is the test we apply to architecture, documentation, and every handover
            conversation.
          </p>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="How we think"
            title={
              <>
                Four principles.
                <br />{" "}
                No posters.
              </>
            }
            body={
              <p>
                These are the tradeoffs we actually make when a project gets difficult. If
                they do not match how you want to work, we are probably not the right team.
              </p>
            }
          />
          <div className="principles">
            {PRINCIPLES.map((principle) => (
              <article className="principle" key={principle.num}>
                <span className="principle-num">{principle.num}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <div className="company-split">
            <div>
              <p className="p-kicker">The studio</p>
              <h2 className="p-h2">A wide range, on purpose.</h2>
              <p className="p-body company-split-copy">
                We are engineers, designers, data people, and consultants who prefer to
                work on the same problem rather than throw it over a wall. That range is
                why a single team can take a product from a rough brief to a running system
                — and why we can tell you when a smaller intervention is the better answer.
              </p>
              <Link className="p-textlink" href="/services">
                Explore capabilities
                <Arrow />
              </Link>
            </div>

            <div className="location-card">
              <p className="p-kicker">Home base</p>
              <p className="location-city">Chennai, India</p>
              <p className="p-body">
                Working worldwide, with overlap for Europe and North America. We travel for
                the moments that matter and keep the rest asynchronous.
              </p>
              <p className="location-coords">13.0827° N, 80.2707° E</p>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        kicker="Come build with us"
        title={
          <>
            Good work needs
            <br />{" "}
            good company.
          </>
        }
        body="We are always interested in people who can hold a problem end to end and explain their choices. And in teams with a problem worth solving."
        actionLabel="See open roles"
        href="/careers"
      />
    </PageShell>
  );
}
