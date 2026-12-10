"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REVEAL_SELECTORS = [
  ".home-cap-head",
  ".home-cap-preview",
  ".home-cap-row",
  ".home-process-head",
  ".home-process-visual",
  ".home-process-step",
  ".home-models-head",
  ".model-card",
  ".p-cta-copy",
  ".p-cta-side",
  ".site-footer-top",
  ".site-footer-word",
  ".site-footer-bottom",
];

export default function HomeSectionsReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const targets: HTMLElement[] = [];
    const seen = new Set<HTMLElement>();
    const triggers: ScrollTrigger[] = [];
    let active = true;

    const progress = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        root.style.setProperty("--scroll-progress", String(self.progress));
      },
    });

    REVEAL_SELECTORS.forEach((selector) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.92 || rect.bottom <= 0) return;
        gsap.set(el, { opacity: 0, y: 24 });
        targets.push(el);
      });
    });

    if (targets.length) {
      const reveal = (batch: Element[]) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.88,
          ease: "power3.out",
          stagger: 0.06,
          overwrite: true,
          onComplete: () => gsap.set(batch, { clearProps: "opacity,transform" }),
        });
      };

      ScrollTrigger.batch(targets, {
        start: "top 90%",
        once: true,
        batchMax: 4,
        onEnter: reveal,
        onEnterBack: reveal,
      }).forEach((trigger) => triggers.push(trigger));
    }

    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh).catch(() => undefined);

    const footerWord = document.querySelector<HTMLElement>(".site-footer-word");
    if (footerWord) {
      triggers.push(
        ScrollTrigger.create({
          trigger: footerWord,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            footerWord.style.setProperty(
              "--footer-shift",
              `${(self.progress - 0.5) * 4}%`,
            );
          },
        }),
      );
    }

    return () => {
      active = false;
      progress.kill();
      triggers.forEach((trigger) => trigger.kill());
      targets.forEach((el) => gsap.set(el, { clearProps: "opacity,transform" }));
      footerWord?.style.removeProperty("--footer-shift");
      root.style.removeProperty("--scroll-progress");
    };
  }, []);

  return <div className="motion-progress" aria-hidden="true" />;
}
