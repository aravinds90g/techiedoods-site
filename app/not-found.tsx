import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Page not found — Techiedoods",
  description: "The page you are looking for has moved or no longer exists.",
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="notfound">
        <div className="notfound-inner">
          <div className="notfound-orbit" aria-hidden="true">
            <span />
          </div>
          <p className="p-eyebrow">404 / Off the map</p>
          <h1>
            This page went
            <br />{" "}
            <em>somewhere else.</em>
          </h1>
          <p className="p-lede">
            The link may be old, or the page may have moved. The work, the thinking, and
            the way to reach us are all still here.
          </p>
          <div className="p-actions">
            <Link className="p-btn p-btn--brand" href="/">
              Back to home
            </Link>
            <Link className="p-btn" href="/contact">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
