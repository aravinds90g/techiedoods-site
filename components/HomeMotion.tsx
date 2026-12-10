"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomeMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.querySelector<HTMLElement>(".v-page");
    if (!root) return;

    let fallback = 0;
    let started = false;
    let mm: gsap.MatchMedia | null = null;
    let intro: gsap.core.Timeline | null = null;
    const statsTweens: gsap.core.Tween[] = [];

    const countStats = () => {
      gsap.utils.toArray<HTMLElement>(".v-stat").forEach((el) => {
        const end = Number.parseInt(el.textContent ?? "0", 10);
        if (!Number.isFinite(end)) return;
        const counter = { value: 0 };
        statsTweens.push(
          gsap.to(counter, {
            value: end,
            duration: 1.1,
            delay: 0.55,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = String(Math.round(counter.value));
            },
            onComplete: () => {
              el.textContent = String(end);
            },
          }),
        );
      });
    };

    const startIntro = () => {
      if (started || !intro) return;
      started = true;
      window.clearTimeout(fallback);
      intro.play(0);
      countStats();
    };

    const ctx = gsap.context(() => {
      intro = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".v-nav .v-brand", { opacity: 0, y: -14, duration: 0.55 })
        .from(
          ".v-links a",
          { opacity: 0, y: -10, duration: 0.45, stagger: 0.055 },
          "-=0.35",
        )
        .from(".v-nav-cta", { opacity: 0, y: -8, duration: 0.45 }, "-=0.3")
        .from(
          ".v-headline",
          { y: 42, duration: 1.1, ease: "power4.out" },
          "-=0.3",
        )
        .from(
          ".v-row > *",
          { opacity: 0, y: 22, duration: 0.6, stagger: 0.08 },
          "-=0.65",
        )
        .from(
          ".v-strip-inner > *",
          { y: 18, duration: 0.55, stagger: 0.07 },
          "-=0.5",
        )
        .from(".v-scroll", { y: 8, duration: 0.4 }, "-=0.45");

      mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const scroll = {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        } as const;

        gsap.to(".v-panel", { yPercent: 8, ease: "none", scrollTrigger: scroll });
        gsap.to(".v-headline", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: scroll,
        });
        gsap.to(".v-row", {
          yPercent: -24,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: scroll,
        });
        gsap.to(".v-strip-inner", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: scroll,
        });
      });
    }, root);

    if (document.documentElement.dataset.heroStart === "true") {
      startIntro();
    } else {
      window.addEventListener("techiedoods:hero-start", startIntro, { once: true });
    }
    fallback = window.setTimeout(startIntro, 4500);

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("techiedoods:hero-start", startIntro);
      statsTweens.forEach((tween) => tween.kill());
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return null;
}
