"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const firstRoute = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.15,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.classList.contains("skip-link")) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const destination = document.querySelector<HTMLElement>(hash);
      if (!destination) return;
      event.preventDefault();
      lenis.scrollTo(destination, { offset: -80 });
      window.history.pushState(null, "", hash);
    };

    const onScrollTop = () => lenis.scrollTo(0);
    const onMenuOpen = () => lenis.stop();
    const onMenuClose = () => lenis.start();

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("td:scroll-top", onScrollTop);
    window.addEventListener("td:menu-open", onMenuOpen);
    window.addEventListener("td:menu-close", onMenuClose);
    ScrollTrigger.refresh();

    let hashTimer = 0;
    if (window.location.hash) {
      const target = document.querySelector<HTMLElement>(window.location.hash);
      if (target) {
        hashTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
          lenis.scrollTo(target, { offset: -80, immediate: true });
        }, 220);
      }
    }

    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("td:scroll-top", onScrollTop);
      window.removeEventListener("td:menu-open", onMenuOpen);
      window.removeEventListener("td:menu-close", onMenuClose);
      window.clearTimeout(hashTimer);
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.location.hash) return;
    const target = document.querySelector<HTMLElement>(window.location.hash);
    if (!target) return;
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80 });
    }, 140);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    const lenis = lenisRef.current;
    if (!lenis) return;
    lenis.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
