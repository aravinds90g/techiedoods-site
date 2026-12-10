import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms — Techiedoods",
  description: "Terms for using the Techiedoods website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell>
      <article className="legal">
        <p className="p-kicker">Legal / Terms</p>
        <h1>Terms of use.</h1>
        <p className="legal-updated">Last updated 10 December 2026</p>

        <h2>Using this site</h2>
        <p>
          This website is operated by Techiedoods. By using it, you agree to use it lawfully
          and not to interfere with its operation, security, or availability.
        </p>

        <h2>Content</h2>
        <p>
          The text, design, code, and marks on this site belong to Techiedoods unless
          otherwise noted. You may read, link to, and quote short excerpts with attribution.
          You may not republish the site or its assets as your own without written
          permission.
        </p>

        <h2>No warranty</h2>
        <p>
          The site is provided as-is. We work to keep it accurate and available, but we do
          not promise that it will be uninterrupted, error-free, or complete. Nothing on the
          site is a binding offer or professional advice.
        </p>

        <h2>Project work</h2>
        <p>
          Any engagement is governed by a separate written agreement. Those terms — scope,
          payment, ownership, confidentiality, and liability — take precedence over anything
          on this website.
        </p>

        <h2>External links</h2>
        <p>
          We may link to third-party sites. We do not control them and are not responsible
          for their content or privacy practices.
        </p>

        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India. Disputes are subject to the
          jurisdiction of the courts of Chennai, Tamil Nadu.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms:{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </article>
    </PageShell>
  );
}
