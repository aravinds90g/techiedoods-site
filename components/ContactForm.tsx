"use client";

import { useState, type FormEvent } from "react";
import Arrow from "./Arrow";
import { SITE } from "@/lib/site";

const PROJECT_TYPES = [
  "Web product",
  "Mobile app",
  "AI / ML",
  "Data science",
  "Cloud & platform",
  "Product design",
  "Management consulting",
  "Not sure yet",
];

const BUDGETS = [
  "Under $10k",
  "$10k–$25k",
  "$25k–$75k",
  "$75k–$150k",
  "$150k+",
  "Not sure yet",
];

const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "Exploring"];

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `Project enquiry — ${value("company") || value("name")}`;
    const body = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `Company: ${value("company") || "—"}`,
      `Project type: ${value("type")}`,
      `Budget: ${value("budget")}`,
      `Timeline: ${value("timeline")}`,
      "",
      "What we're building:",
      value("message"),
    ].join("\n");

    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-name">Name *</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            placeholder="Your name"
          />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Work email *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
          />
        </div>
        <div className="field">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            placeholder="Company or project"
          />
        </div>
        <div className="field">
          <label htmlFor="contact-type">What do you need?</label>
          <select id="contact-type" name="type" defaultValue={PROJECT_TYPES[0]}>
            {PROJECT_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="contact-budget">Budget range</label>
          <select id="contact-budget" name="budget" defaultValue={BUDGETS[2]}>
            {BUDGETS.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="contact-timeline">Timeline</label>
          <select id="contact-timeline" name="timeline" defaultValue={TIMELINES[1]}>
            {TIMELINES.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor="contact-message">What are you building? *</label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            placeholder="The problem, the people, the deadline — a few sentences is enough."
          />
        </div>
      </div>

      <div className="form-submit">
        <button className="p-btn p-btn--brand" type="submit">
          Open email draft
          <Arrow />
        </button>
        <p className="form-note" role="status" aria-live="polite">
          {opened
            ? "Your email app should open with the brief. If it doesn't, email us directly."
            : "This form opens your email app. Nothing is sent to a server."}
        </p>
      </div>
    </form>
  );
}
