"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import Arrow from "./Arrow";

const CAPABILITIES = [
  {
    num: "01",
    title: "Web engineering",
    short: "Fast, accessible sites and tools.",
    body: "Marketing sites, commerce, and internal tools built on Next.js and React — with performance and accessibility designed in.",
    tags: ["Next.js", "React", "Commerce", "Accessibility"],
    tone: "blue",
  },
  {
    num: "02",
    title: "Mobile products",
    short: "iOS and Android that feel native.",
    body: "React Native and Expo products with release pipelines, offline behaviour, and a path to native where it matters.",
    tags: ["React Native", "Expo", "Swift", "Kotlin"],
    tone: "gold",
  },
  {
    num: "03",
    title: "AI & ML",
    short: "Assistants with evaluation built in.",
    body: "Retrieval, decision support, and agents with an evaluation loop, guardrails, and a human escalation path.",
    tags: ["LLMs", "RAG", "Evals", "Python"],
    tone: "ink",
  },
  {
    num: "04",
    title: "Data science",
    short: "Pipelines that answer a real question.",
    body: "Analytics, forecasting, and experimentation — documented and maintainable by the team that inherits them.",
    tags: ["Analytics", "Forecasting", "ETL"],
    tone: "blue",
  },
  {
    num: "05",
    title: "Cloud & platform",
    short: "Infrastructure that stays calm.",
    body: "Architecture, migrations, observability, and cost control on AWS and GCP — built for the people on call.",
    tags: ["AWS", "GCP", "Terraform", "Observability"],
    tone: "gold",
  },
  {
    num: "06",
    title: "Product design",
    short: "Systems that survive engineering.",
    body: "Research, interaction, prototypes, and design systems that hold up in production.",
    tags: ["UX", "UI", "Design systems", "Prototyping"],
    tone: "ink",
  },
] as const;

export default function HomeCapabilities() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const previewRef = useRef<HTMLDivElement>(null);
  const service = CAPABILITIES[active];

  const onPreviewMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const element = previewRef.current;
    if (!element || event.pointerType !== "mouse") return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  const resetSpot = () => {
    previewRef.current?.style.setProperty("--spot-x", "50%");
    previewRef.current?.style.setProperty("--spot-y", "50%");
  };

  return (
    <section className="h-section home-cap" id="capabilities" aria-labelledby="home-cap-title">
      <div className="home-shell">
        <div className="home-cap-head">
          <div>
            <p className="p-eyebrow">Capabilities / One team</p>
            <h2 className="p-h2" id="home-cap-title">
              Every layer.
              <br />
              <em>One accountable team.</em>
            </h2>
          </div>
          <div className="home-cap-intro">
            <p className="p-body">
              Product, engineering, data, and cloud under one roof. Choose a capability to
              see the work behind it.
            </p>
            <Link className="p-textlink" href="/services">
              Explore all services
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="home-cap-layout">
          <div className="home-cap-list">
            {CAPABILITIES.map((item, index) => (
              <button
                key={item.num}
                type="button"
                className={`home-cap-row${active === index ? " is-active" : ""}`}
                aria-pressed={active === index}
                aria-controls="home-cap-preview"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                <span className="home-cap-num">{item.num}</span>
                <span className="home-cap-row-copy">
                  <strong>{item.title}</strong>
                  <span className="home-cap-row-desc">{item.short}</span>
                  <span className="home-cap-row-details">
                    <span className="home-cap-row-body">{item.body}</span>
                    <span className="home-cap-row-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                  </span>
                </span>
                <span className="home-cap-toggle" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div
            className="home-cap-preview"
            id="home-cap-preview"
            aria-live="polite"
            ref={previewRef}
            onPointerMove={onPreviewMove}
            onPointerLeave={resetSpot}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={service.num}
                className={`home-cap-preview-inner tone-${service.tone}`}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="home-cap-big" aria-hidden="true">
                  {service.num}
                </span>
                <div className="home-cap-preview-top">
                  <p className="home-cap-preview-kicker">Capability {service.num}</p>
                  <h3>{service.title}</h3>
                </div>
                <p className="home-cap-preview-body">{service.body}</p>
                <div className="home-cap-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="home-cap-visual" aria-hidden="true">
                  <span />
                </span>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
