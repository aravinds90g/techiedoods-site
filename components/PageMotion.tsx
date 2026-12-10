"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const REVEAL_SELECTORS = [
  ".home-cap-head",
  ".home-cap-preview",
  ".home-cap-row",
  ".home-process-head",
  ".home-process-visual",
  ".home-process-step",
  ".home-models-head",
  ".p-section-head",
  ".manifesto > *",
  ".p-statement blockquote",
  ".p-statement-note",
  ".svc-card",
  ".flow-step",
  ".stack-row",
  ".principle",
  ".company-split > *",
  ".location-card",
  ".model-card",
  ".compare-wrap",
  ".featured",
  ".post-card",
  ".post-header h1",
  ".post-excerpt",
  ".post-back",
  ".post-body h2",
  ".post-body blockquote",
  ".post-foot",
  ".role",
  ".benefit",
  ".contact-form",
  ".contact-panel",
  ".faq-item",
  ".legal h1",
  ".legal h2",
  ".p-cta-copy",
  ".p-cta-side",
  ".site-footer-top",
  ".site-footer-word",
  ".site-footer-bottom",
  ".notfound-inner > *",
];

export default function PageMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    const triggers: ScrollTrigger[] = [];
    const revealTargets: HTMLElement[] = [];
    let split: SplitText | null = null;
    let magneticCleanup: (() => void) | null = null;
    let active = true;

    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        root.style.setProperty("--scroll-progress", String(self.progress));
        header?.classList.toggle("is-scrolled", self.scroll() > 12);
      },
    });

    const ctx = gsap.context(() => {
      const hero = document.querySelector<HTMLElement>("[data-page-hero]");
      if (hero) {
        const title = hero.querySelector<HTMLElement>(".p-display");
        if (title) {
          try {
            split = SplitText.create(title, {
              type: "lines,words",
              linesClass: "split-line",
              wordsClass: "split-word",
              mask: "lines",
              aria: "auto",
            });
          } catch {
            split = null;
          }
        }

        const words = split?.words?.length ? split.words : title ? [title] : [];
        const tl = gsap.timeline({
          delay: 0.12,
          defaults: { ease: "power3.out" },
        });

        const eyebrow = hero.querySelector(".p-eyebrow");
        if (eyebrow) {
          tl.from(eyebrow, { opacity: 0, y: 14, duration: 0.55 });
        }
        if (words.length) {
          tl.from(
            words,
            {
              yPercent: 115,
              opacity: 0,
              duration: 1.05,
              stagger: 0.028,
              ease: "power4.out",
            },
            "-=0.28",
          );
        }
        const lede = hero.querySelector(".p-lede");
        if (lede) {
          tl.from(lede, { opacity: 0, y: 18, duration: 0.65 }, "-=0.55");
        }
        const actions = hero.querySelectorAll(".p-actions > *");
        if (actions.length) {
          tl.from(
            actions,
            { opacity: 0, y: 14, duration: 0.5, stagger: 0.08 },
            "-=0.42",
          );
        }
      } else {
        const intro = document.querySelector<HTMLElement>(
          ".post-header-inner, .legal, .notfound-inner",
        );
        const title = intro?.querySelector<HTMLElement>("h1");
        if (intro && title) {
          try {
            split = SplitText.create(title, {
              type: "lines,words",
              linesClass: "split-line",
              wordsClass: "split-word",
              mask: "lines",
              aria: "auto",
            });
          } catch {
            split = null;
          }

          const words = split?.words?.length ? split.words : [title];
          const tl = gsap.timeline({
            delay: 0.12,
            defaults: { ease: "power3.out" },
          });

          const kicker = intro.querySelector(
            ".post-back, .post-meta, .p-kicker, .p-eyebrow",
          );
          if (kicker) {
            tl.from(kicker, { opacity: 0, y: 12, duration: 0.5 });
          }
          tl.from(
            words,
            {
              yPercent: 115,
              opacity: 0,
              duration: 1,
              stagger: 0.025,
              ease: "power4.out",
            },
            "-=0.25",
          );
          const copy = intro.querySelector(".post-excerpt, .p-lede");
          if (copy) {
            tl.from(copy, { opacity: 0, y: 16, duration: 0.6 }, "-=0.45");
          }
        }
      }

      const headerItems = document.querySelectorAll(
        ".site-header .site-brand, .site-nav-link",
      );
      if (headerItems.length) {
        gsap.from(headerItems, {
          opacity: 0,
          y: -12,
          duration: 0.5,
          stagger: 0.05,
          ease: "power3.out",
          delay: 0.05,
        });
      }

      const headerCta = document.querySelector<HTMLElement>(".site-header-cta");
      if (headerCta) {
        gsap.from(headerCta, {
          opacity: 0,
          duration: 0.4,
          delay: 0.08,
          ease: "power2.out",
        });

        if (!window.matchMedia("(pointer: coarse)").matches) {
          const xTo = gsap.quickTo(headerCta, "x", {
            duration: 0.45,
            ease: "power3",
          });
          const yTo = gsap.quickTo(headerCta, "y", {
            duration: 0.45,
            ease: "power3",
          });

          const move = (event: PointerEvent) => {
            const rect = headerCta.getBoundingClientRect();
            xTo((event.clientX - rect.left - rect.width / 2) * 0.18);
            yTo((event.clientY - rect.top - rect.height / 2) * 0.18);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };

          headerCta.addEventListener("pointermove", move);
          headerCta.addEventListener("pointerleave", leave);
          magneticCleanup = () => {
            headerCta.removeEventListener("pointermove", move);
            headerCta.removeEventListener("pointerleave", leave);
            gsap.set(headerCta, { x: 0, y: 0 });
          };
        }
      }

      const seen = new Set<HTMLElement>();
      REVEAL_SELECTORS.forEach((selector) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (seen.has(el) || el.closest("[data-no-motion]")) return;
          seen.add(el);

          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.92 || rect.bottom <= 0) return;

          gsap.set(el, { opacity: 0, y: 24 });
          revealTargets.push(el);
        });
      });

      if (revealTargets.length) {
        const revealBatch = (batch: Element[]) => {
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

        ScrollTrigger.batch(revealTargets, {
          start: "top 90%",
          once: true,
          batchMax: 4,
          onEnter: revealBatch,
          onEnterBack: revealBatch,
        }).forEach((trigger) => triggers.push(trigger));
      }

      const diagram = document.querySelector<HTMLElement>("[data-stack-diagram]");
      if (diagram) {
        const paths = diagram.querySelectorAll("[data-draw]");
        const nodes = diagram.querySelectorAll("[data-node]");
        gsap.set(paths, { drawSVG: "0%" });
        gsap.set(nodes, { opacity: 0, scale: 0.94, transformOrigin: "center" });

        triggers.push(
          ScrollTrigger.create({
            trigger: diagram,
            start: "top 82%",
            once: true,
            onEnter: () => {
              gsap.to(paths, {
                drawSVG: "100%",
                duration: 1.25,
                stagger: 0.08,
                ease: "power2.inOut",
              });
              gsap.to(nodes, {
                opacity: 1,
                scale: 1,
                duration: 0.65,
                stagger: 0.07,
                ease: "power3.out",
              });
            },
          }),
        );
      }

      const art = document.querySelector<HTMLElement>("[data-reveal-art]");
      if (art) {
        gsap.fromTo(
          art,
          { clipPath: "inset(0 0 0 100%)" },
          {
            clipPath: "inset(0 0 0 0%)",
            duration: 1.1,
            ease: "power4.inOut",
            scrollTrigger: { trigger: art, start: "top 86%", once: true },
          },
        );
      }
    }, document.body);

    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      active = false;
      progressTrigger.kill();
      triggers.forEach((trigger) => trigger.kill());
      magneticCleanup?.();
      ctx.revert();
      split?.revert();
      revealTargets.forEach((el) => gsap.set(el, { clearProps: "opacity,transform" }));
      root.style.removeProperty("--scroll-progress");
      header?.classList.remove("is-scrolled");
    };
  }, []);

  return <div className="motion-progress" aria-hidden="true" />;
}
