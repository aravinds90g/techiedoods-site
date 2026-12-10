"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    title: "Ticket comes in",
    body: "A shopper files a return claim with the purchase details, why it's going back, and any proof they can share.",
  },
  {
    title: "Review record",
    body: "Your agent scans the buyer profile, earlier purchases, prior returns, and any notable account events.",
  },
  {
    title: "Apply the rules",
    body: "Your agent measures the claim against return terms, qualifying conditions, time limits, and edge cases.",
  },
];

export default function HumanLoop() {
  const [active, setActive] = useState(0);
  const shellRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const sticky = stickyRef.current;
    if (!shell || !sticky) return;

    sticky.classList.add("is-inview");

    // Phones show the three steps as a normal stacked list.
    if (window.matchMedia("(max-width: 760px)").matches) return;

    let frame = 0;
    let current = -1;

    const measure = () => {
      const top = shell.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const index = top > vh * 0.28 ? 0 : top > vh * 0.16 ? 1 : 2;

      if (index !== current) {
        current = index;
        setActive(index);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    measure();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      className="hloop-shell"
      id="escalation"
      ref={shellRef}
      aria-labelledby="hloop-title"
    >
      <div className="hloop" ref={stickyRef}>
        <div className="hloop-head">
          <span className="hloop-eyebrow">Expert escalation</span>
          <h2 className="hloop-title" id="hloop-title">
            Humans take over only at
            <br />{" "}
            the crunch.
          </h2>
        </div>

        <div className="hloop-track">
          {STEPS.map((step, index) => (
            <div
              key={step.title}
              className={`hloop-panel${active === index ? " is-active" : ""}`}
            >
              <div className="hloop-panel-inner">
                <span className="hloop-num" aria-hidden="true">
                  {index + 1}
                </span>
                <div className="hloop-step">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="hloop-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(active + 1) / STEPS.length})` }} />
        </div>
        <p className="hloop-hint">Keep scrolling · 1 → 2 → 3</p>
      </div>
    </section>
  );
}
