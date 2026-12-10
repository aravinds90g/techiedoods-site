"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

const WIPE_PATH =
  "M43 259C296 11.5688 994 -3 922.994 498.259C851.988 999.517 281.229 1004.28 123 767C-35.2287 529.721 179 259 472 259C765 259 792 498.259 659 654C526 809.741 319 755 285 669.001C251 583.001 299 452 496 452C693 452 876.073 639.171 935 937.001";

const HERO_START_EVENT = "techiedoods:hero-start";

export default function LoadWipe() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const path = pathRef.current;
    const main = document.querySelector<HTMLElement>("main.site-main");
    const root = document.documentElement;
    if (!overlay || !path || !main) return;

    let active = true;
    let finished = false;
    let started = false;
    let timeline: gsap.core.Timeline | null = null;
    let failsafe = 0;
    let fontTimer = 0;

    const startHero = () => {
      if (root.dataset.heroStart === "true") {
        window.dispatchEvent(new Event(HERO_START_EVENT));
        return;
      }
      root.dataset.heroStart = "true";
      window.dispatchEvent(new Event(HERO_START_EVENT));
    };

    const showMain = () => {
      if (!active) return;
      root.dataset.pageRevealed = "true";
      gsap.set(main, { autoAlpha: 1 });
      startHero();
    };

    const finish = () => {
      if (!active || finished) return;
      finished = true;
      window.clearTimeout(failsafe);
      window.clearTimeout(fontTimer);
      root.dataset.pageReady = "true";
      root.dataset.pageRevealed = "true";
      gsap.set(main, { autoAlpha: 1 });
      startHero();
      overlay.dataset.transitionReady = "true";
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    // The thick scribble is already visible at first paint; re-assert its
    // full/30% state so the props are exact when the timeline begins.
    gsap.set(path, { drawSVG: "0% 100%", strokeWidth: "30%" });
    gsap.set(main, { autoAlpha: 0 });
    failsafe = window.setTimeout(finish, 4000);

    const begin = () => {
      if (!active || started || finished) return;
      started = true;
      window.clearTimeout(fontTimer);
      root.dataset.pageReady = "true";

      timeline = gsap.timeline({ onComplete: finish });
      timeline.call(showMain, [], 0.4);
      timeline.to(
        path,
        {
          drawSVG: "100% 100%",
          strokeWidth: "5%",
          duration: 1.25,
          ease: "power1.inOut",
        },
        0.4,
      );
    };

    Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => {
        fontTimer = window.setTimeout(resolve, 1500);
      }),
    ]).then(begin);

    return () => {
      active = false;
      finished = true;
      window.clearTimeout(failsafe);
      window.clearTimeout(fontTimer);
      timeline?.kill();
    };
  }, []);

  return (
    <div className="load-wipe" ref={overlayRef} aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path ref={pathRef} d={WIPE_PATH} />
      </svg>
    </div>
  );
}
