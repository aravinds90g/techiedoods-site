import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy — Techiedoods",
  description: "How Techiedoods handles information you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <article className="legal">
        <p className="p-kicker">Legal / Privacy</p>
        <h1>Privacy, in plain language.</h1>
        <p className="legal-updated">Last updated 10 December 2026</p>

        <h2>What we collect</h2>
        <p>
          When you email us or use the contact form, we receive the information you choose
          to send: your name, email address, company, project details, and any attachments.
          This website does not set advertising cookies and does not run third-party
          tracking scripts.
        </p>

        <h2>How we use it</h2>
        <p>
          We use your information to reply to your enquiry, shape a proposal, and keep a
          record of the conversation. We do not sell it, rent it, or add you to a marketing
          list without your agreement.
        </p>

        <h2>Who can see it</h2>
        <p>
          Only the Techiedoods people who need to respond to you. We use standard email and
          cloud services to operate the studio; those providers process data on our behalf
          under their own security and privacy terms.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep enquiry correspondence for as long as it is useful for the relationship
          and our records, then delete it. If you want us to remove your information sooner,
          email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will act on it.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us what we hold about you, request a correction, or ask us to delete
          it. You can also object to how we use it. We will respond within a reasonable
          period and explain anything we cannot do.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this page:{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Based in {SITE.location}.
        </p>
      </article>
    </PageShell>
  );
}
