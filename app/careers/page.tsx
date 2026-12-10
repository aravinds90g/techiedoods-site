import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PageShell from "@/components/PageShell";
import Ticker from "@/components/Ticker";
import { PageCTA, PageHero, SectionHead } from "@/components/PageKit";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers — Techiedoods",
  description:
    "Join a small product and technology studio in Chennai. Senior people, real ownership, and work you would want to review.",
  alternates: { canonical: "/careers" },
};

const ROLES = [
  {
    title: "Senior Full-stack Engineer",
    team: "Engineering",
    location: "Chennai / Remote",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    team: "Design",
    location: "Chennai / Hybrid",
    type: "Full-time",
  },
  {
    title: "AI/ML Engineer",
    team: "Data & AI",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Delivery Lead",
    team: "Delivery",
    location: "Chennai",
    type: "Full-time",
  },
];

const BENEFITS = [
  {
    num: "01",
    title: "Small teams",
    body: "You will know why the work matters and who it is for. No layer of people between you and the problem.",
  },
  {
    num: "02",
    title: "Direct access",
    body: "Clients, decisions, and the consequences. We hire people who want the context, not just the ticket.",
  },
  {
    num: "03",
    title: "Time to think",
    body: "We would rather ship the right thing a week later than the wrong thing on time. The plan makes room for that.",
  },
  {
    num: "04",
    title: "Real ownership",
    body: "You own a surface end to end — design, build, handoff, and the follow-up when it is live.",
  },
];

const PROCESS = [
  {
    num: "01",
    title: "Intro — 30 min",
    body: "A conversation about what you have built, what you want next, and whether the fit is mutual.",
  },
  {
    num: "02",
    title: "Craft — 60 min",
    body: "A walk through a real problem, your decisions, and the tradeoffs you would make again.",
  },
  {
    num: "03",
    title: "Team — 45 min",
    body: "Meet the people you would work with. Ask the uncomfortable questions.",
  },
  {
    num: "04",
    title: "Offer",
    body: "Written, specific, and open to questions. No pressure to decide on the call.",
  },
];

function applyHref(role: string) {
  return `mailto:${SITE.careersEmail}?subject=${encodeURIComponent(`Application — ${role}`)}`;
}

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers / Join the studio"
        title={
          <>
            Do the work
            <br />{" "}
            you would want to <em>review.</em>
          </>
        }
        lede="We hire people who can hold a problem end to end, explain their choices, and leave the codebase better than they found it."
        actions={
          <>
            <a className="p-btn p-btn--brand" href="#roles">
              See open roles
              <Arrow />
            </a>
            <Link className="p-btn" href="/company">
              Meet the company
            </Link>
          </>
        }
      />

      <Ticker
        label="Teams"
        items={["Engineering", "Design", "Data & AI", "Delivery", "Chennai / remote"]}
      />

      <section className="p-section" id="roles">
        <div className="p-section-inner">
          <SectionHead
            kicker="Open roles"
            title="Four seats. No filler."
            body={
              <p>
                We keep the list short because every role is a real seat on a real team. If
                you do not see your role, write anyway — tell us what you would own.
              </p>
            }
          />
          <div className="roles">
            {ROLES.map((role) => (
              <a className="role" href={applyHref(role.title)} key={role.title}>
                <span className="role-title">
                  {role.title}
                  <small>{role.team}</small>
                </span>
                <span className="role-location">{role.location}</span>
                <span className="role-type">{role.type}</span>
                <span className="role-arrow">
                  <Arrow />
                </span>
              </a>
            ))}
          </div>
          <p className="roles-note">
            Applications open an email draft to{" "}
            <a href={`mailto:${SITE.careersEmail}`}>{SITE.careersEmail}</a>. Include a
            project you are proud of and what you did on it.
          </p>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="What it is like"
            title="The work, without the theatre."
            body={
              <p>
                We are not trying to be the biggest studio. We are trying to be the one
                where senior people can do their best work without fighting the process.
              </p>
            }
          />
          <div className="benefits">
            {BENEFITS.map((benefit) => (
              <article className="benefit" key={benefit.num}>
                <span className="principle-num">{benefit.num}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.body}</p>
              </article>
            ))}
          </div>
          <p className="benefits-note">
            Competitive pay, flexible hours, a learning budget, and equipment you do not
            have to fight for. The rest is the work.
          </p>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="Hiring"
            title="Four conversations."
            body={
              <p>
                No whiteboard trivia and no unpaid take-home. We want to see how you think,
                not how well you perform under artificial constraints.
              </p>
            }
          />
          <div className="flow">
            {PROCESS.map((step) => (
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
        kicker="No role for you?"
        title={
          <>
            Tell us what
            <br />{" "}
            you would own.
          </>
        }
        body="A short note about the work you want to do, a project you are proud of, and the part you would do differently next time."
        actionLabel="Write to careers"
        href={`mailto:${SITE.careersEmail}`}
      />
    </PageShell>
  );
}
