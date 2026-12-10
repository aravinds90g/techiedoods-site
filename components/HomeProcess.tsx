"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import Arrow from "./Arrow";

gsap.registerPlugin(ScrollTrigger);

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
    body: "Weekly working demos, small releases, and decisions recorded where the code lives. No status theatre.",
  },
  {
    num: "04",
    title: "Hand off",
    body: "Runbooks, tests, and a team that can operate it without us. The finish line is independence, not dependence.",
  },
] as const;

export default function HomeProcess() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const reduced = useReducedMotion();
  const step = STEPS[active];

  useEffect(() => {
    if (reduced) return;

    const triggers: ScrollTrigger[] = [];
    stepRefs.current.forEach((element, index) => {
      if (!element) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: element,
          start: "top 56%",
          end: "bottom 44%",
          onToggle: (self) => {
            if (self.isActive) setActive(index);
          },
        }),
      );
    });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [reduced]);

  return (
    <section
      className="h-section home-process"
      id="process"
      aria-labelledby="home-process-title"
      data-active={active}
    >
      <div className="home-shell">
        <div className="home-process-head">
          <div>
            <p className="p-eyebrow">Process / No black box</p>
            <h2 className="p-h2" id="home-process-title">
              Four moves.
              <br />
              <em>Visible decisions.</em>
            </h2>
          </div>
          <div className="home-process-intro">
            <p className="p-body">
              You see the work every week, and you can change your mind while change is
              still cheap. The handoff is designed from day one.
            </p>
            <Link className="p-textlink" href="/partners">
              See how we engage
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="home-process-layout">
          <div className="home-process-visual" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.num}
                className="home-process-visual-inner"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="home-process-big">{step.num}</span>
                <div>
                  <p className="home-process-kicker">Step {step.num} / 04</p>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="home-process-dots">
              {STEPS.map((item, index) => (
                <span
                  key={item.num}
                  className={active === index ? "is-active" : ""}
                />
              ))}
            </div>
            <span className="home-process-ring" />
          </div>

          <div className="home-process-steps">
            <span className="home-process-rail" aria-hidden="true">
              <span style={{ height: `${((active + 1) / STEPS.length) * 100}%` }} />
            </span>
            {STEPS.map((item, index) => (
              <article
                key={item.num}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                className={`home-process-step${active === index ? " is-active" : ""}`}
              >
                <span className="home-process-step-num">{item.num}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
