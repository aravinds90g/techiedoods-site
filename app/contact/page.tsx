import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageShell from "@/components/PageShell";
import Ticker from "@/components/Ticker";
import { PageHero, SectionHead } from "@/components/PageKit";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Techiedoods",
  description:
    "Tell Techiedoods what you are building. A short brief is enough; we reply within two business days with the right questions and a rough shape.",
  alternates: { canonical: "/contact" },
};

const FAQS = [
  {
    question: "What does a project cost?",
    answer:
      "Most engagements start between $15k and $75k depending on scope, team, and timeline. After the fit call you get a written range and the assumptions behind it — never a surprise invoice.",
  },
  {
    question: "How fast can you start?",
    answer:
      "Usually within two to three weeks for a project or dedicated team, and sooner for staff augmentation. If the timing is tighter, say so in the brief and we will tell you honestly whether it is possible.",
  },
  {
    question: "Do you work with agencies?",
    answer:
      "Yes. We can be the delivery team behind your client work, white-labelled or credited. We will agree the client-facing boundaries and communication line before kickoff.",
  },
  {
    question: "Who owns the code and infrastructure?",
    answer:
      "You do. Source, infrastructure, and documentation are handed over in your accounts. We can operate it with you, but the default is independence.",
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact / Start a project"
        title={
          <>
            Tell us what
            <br />{" "}
            you are <em>building.</em>
          </>
        }
        lede="A short brief is enough. We will reply within two business days with the right questions, a rough shape, and whether we are a fit."
      />

      <Ticker
        label="How it starts"
        items={["Send a brief", "Fit call", "Written shape", "Kickoff", "Weekly demos"]}
      />

      <section className="p-section" id="brief">
        <div className="p-section-inner">
          <div className="contact-layout">
            <div>
              <div className="contact-intro">
                <p className="p-kicker">The brief</p>
                <h2 className="p-h2">A few sentences is enough.</h2>
                <p className="p-body">
                  What is the problem, who is it for, and what does done look like? Add the
                  deadline and the constraint that matters most. We will take it from there.
                </p>
              </div>
              <ContactForm />
            </div>

            <aside className="contact-aside">
              <div className="contact-panel">
                <p className="p-kicker">Direct</p>
                <a className="contact-email" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                <p className="p-body">
                  For new work, partnerships, and everything that does not fit a form.
                </p>
              </div>

              <div className="contact-panel">
                <p className="p-kicker">What happens next</p>
                <ol className="contact-steps">
                  <li>
                    <span>01</span>
                    <p>We read the brief and reply within two business days.</p>
                  </li>
                  <li>
                    <span>02</span>
                    <p>A 30-minute fit call: constraints, decisions, and timing.</p>
                  </li>
                  <li>
                    <span>03</span>
                    <p>A written shape with scope, team, milestones, and assumptions.</p>
                  </li>
                </ol>
              </div>

              <div className="contact-panel contact-panel--gold">
                <p className="p-kicker">Careers</p>
                <p className="p-body">
                  Looking for a role rather than a project? Write to{" "}
                  <a href={`mailto:${SITE.careersEmail}`}>{SITE.careersEmail}</a> or see{" "}
                  <Link href="/careers">open roles</Link>.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <SectionHead
            kicker="Questions"
            title="Before you write."
            body={
              <p>
                The things clients ask most often, answered plainly. If your question is not
                here, put it in the brief.
              </p>
            }
          />
          <div className="faq">
            {FAQS.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
