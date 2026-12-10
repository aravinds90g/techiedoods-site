"use client";

import { useEffect, useRef, useState } from "react";

const SLOT = 1750;
const CYCLE = 7000;

const WORDS = [
  { label: "Build", icon: "/icons/buildweb.webp", tint: "#4F6BFF" },
  { label: "Design", icon: "/icons/browse.webp", tint: "#D9A21B" },
  { label: "Automate", icon: "/icons/transact.webp", tint: "#3FB874" },
  { label: "Connect", icon: "/icons/message.webp", tint: "#C564C4" },
] as const;

const NAV = [
  { label: "Services", href: "/services" },
  { label: "Company", href: "/company" },
  { label: "Partners", href: "/partners" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);
const easeIn = (value: number) => value * value * value;

function Mark() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 4a16 16 0 0 0-11.3 4.7A16 16 0 0 0 4 20" stroke="#1643D4" strokeWidth="5" />
      <path d="M20 36a16 16 0 0 0 11.3-4.7A16 16 0 0 0 36 20" stroke="#E1AD1B" strokeWidth="5" />
      <path d="M4 20h10M26 20h10" stroke="#1643D4" strokeWidth="5" />
    </svg>
  );
}

function Sprout() {
  return (
    <svg className="v-sprout" viewBox="0 0 100 120" fill="none" aria-hidden="true">
      <path d="M50 112V44" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M50 72C32 72 21 59 18 42C36 42 47 54 50 72Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M50 58C68 58 79 45 82 28C64 28 53 40 50 58Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M18 114H82" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function VelaHero() {
  const rootRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const iconRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const words = wordRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
    const icons = iconRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
    const panels = panelRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
    const cta = ctaRef.current;
    if (!words.length || !panels.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      panels.forEach((panel, index) => panel.classList.toggle("is-active", index === 1));
      words.forEach((word, index) => {
        word.style.opacity = index === 1 ? "1" : "0";
        word.style.transform = "none";
        word.style.filter = "none";
      });
      icons.forEach((icon) => {
        icon.style.transform = "none";
      });
      cta?.classList.remove("is-filled");
      return;
    }

    let raf = 0;
    let clockStart = 0;
    let pausedTotal = 0;
    let hiddenAt = 0;
    let lastPanel = -1;
    let lastFill: boolean | null = null;
    let paused = false;
    let started = false;
    let startTimer = 0;

    const render = (t: number) => {
      for (let index = 0; index < words.length; index += 1) {
        const raw = t - index * SLOT;
        const d = ((((raw + 3500) % CYCLE) + CYCLE) % CYCLE) - 3500;

        const enter = clamp((d + 250) / 500);
        const leave = clamp((d - 1330) / 420);
        const enterEase = easeOut(enter);
        const leaveEase = easeIn(leave);
        const opacity = enter * (1 - leave);
        const y = (1 - enterEase) * 0.32 - leaveEase * 0.16;
        const scale = 0.96 + 0.04 * enterEase;
        const blur = (1 - enterEase) * 10 + leaveEase * 8;

        const word = words[index];
        word.style.opacity = String(opacity);
        word.style.transform = `translateY(${y}em) scale(${scale})`;
        word.style.filter = `blur(${blur}px)`;

        const iconEnter = clamp((d + 190) / 500);
        const iconEase = easeOut(iconEnter);
        const icon = icons[index];
        if (icon) {
          icon.style.transform = `scale(${0.7 + 0.3 * iconEase}) rotate(${-14 * (1 - iconEase)}deg)`;
        }
      }

      const panelIndex = Math.floor((t + 385) / SLOT) % 4;
      if (panelIndex !== lastPanel) {
        panels.forEach((panel, index) => panel.classList.toggle("is-active", index === panelIndex));
        lastPanel = panelIndex;
      }

      const slotIndex = Math.floor(t / SLOT);
      const fill = slotIndex === 0 && t > 250 && t < 1330;
      if (cta && fill !== lastFill) {
        cta.classList.toggle("is-filled", fill);
        lastFill = fill;
      }
    };

    const loop = (now: number) => {
      if (paused) return;
      const t = (((now - clockStart - pausedTotal) % CYCLE) + CYCLE) % CYCLE;
      render(t);
      raf = requestAnimationFrame(loop);
    };

    // Deterministic seek for recording and visual tests. It freezes the clock.
    const seek = (ms: number) => {
      paused = true;
      cancelAnimationFrame(raf);
      raf = 0;
      lastPanel = -1;
      lastFill = null;
      rootRef.current?.classList.add("is-seeking");
      render((((ms % CYCLE) + CYCLE) % CYCLE));
    };

    const rootEl = rootRef.current as
      | (HTMLElement & { __velaSeek?: (ms: number) => void })
      | null;
    if (rootEl) rootEl.__velaSeek = seek;

    const start = () => {
      if (started) return;
      started = true;
      window.clearTimeout(startTimer);
      clockStart = performance.now();
      pausedTotal = 0;
      hiddenAt = 0;
      render(0);
      raf = requestAnimationFrame(loop);
    };

    const onHeroStart = () => start();

    const onVisibility = () => {
      if (document.hidden) {
        hiddenAt = performance.now();
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        if (hiddenAt) {
          pausedTotal += performance.now() - hiddenAt;
          hiddenAt = 0;
        }
        if (started && !raf) raf = requestAnimationFrame(loop);
      }
    };

    // The load wipe reveals main at 0.4s and starts the hero clock with it.
    // The dataset check covers the case where the event fired before this
    // effect mounted; the timer is a last-resort backstop.
    render(0);
    if (document.documentElement.dataset.heroStart === "true") {
      start();
    } else {
      window.addEventListener("techiedoods:hero-start", onHeroStart, { once: true });
    }
    startTimer = window.setTimeout(start, 4200);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(startTimer);
      window.removeEventListener("techiedoods:hero-start", onHeroStart);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rootEl) delete rootEl.__velaSeek;
    };
  }, []);

  return (
    <section className="v-page" ref={rootRef} aria-label="Techiedoods">
      <div className="v-frame">
        <div className="v-panel">
          <div aria-hidden="true">
            {WORDS.map((word, index) => (
              <div
                key={word.label}
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
                className={`v-layer v-layer--${index}${index === 0 ? " is-active" : ""}`}
              />
            ))}
            <div className="v-grain" />
          </div>

          <nav className="v-nav" aria-label="Primary">
            <a className="v-brand" href="/" aria-label="Techiedoods home">
              <Mark />
              <span>Techiedoods</span>
            </a>

            <div className="v-links">
              {NAV.map((item) => (
                <a className="v-link" href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </div>

            <a className="v-nav-cta" href="/contact">
              Get a quote
            </a>

            <button
              ref={toggleRef}
              type="button"
              className="v-menu-btn"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="v-mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span />
            </button>
          </nav>

          <h1 className="v-headline" aria-label="Build on your terms">
            <span className="v-line1" aria-hidden="true">
              <span className="v-slot">
                {WORDS.map((word, index) => (
                  <span
                    className={`v-word${index === 0 ? " v-word--0" : ""}`}
                    key={word.label}
                    ref={(el) => {
                      wordRefs.current[index] = el;
                    }}
                  >
                    <span
                      className="v-icon-enter"
                      ref={(el) => {
                        iconRefs.current[index] = el;
                      }}
                    >
                      <span className="v-icon-float">
                        <span
                          className="v-tint"
                          style={
                            {
                              "--tint": word.tint,
                              "--mask": `url(${word.icon})`,
                            } as React.CSSProperties
                          }
                        >
                          <img src={word.icon} alt="" draggable={false} decoding="async" />
                          <span className="v-tint-layer" />
                        </span>
                      </span>
                    </span>
                    <span className="v-label">{word.label}</span>
                  </span>
                ))}
              </span>
            </span>
            <span className="v-line2" aria-hidden="true">
              on your terms
            </span>
          </h1>

          <div className="v-row">
            <a ref={ctaRef} className="v-btn v-btn--primary" href="/contact">
              Start a project
            </a>
            <a className="v-btn" href="/services">
              Explore services
            </a>
            <p className="v-caption">
              Techiedoods builds web, mobile, AI and cloud products — with management
              consulting under one roof.
            </p>
          </div>
        </div>

        <div className="v-strip">
          <svg
            className="v-notch"
            viewBox="0 0 1440 62"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 62 H1062 C1092 62 1098 54 1116 34 C1138 9 1146 1 1178 1 H1440 V62 Z"
              fill="var(--v-cream)"
            />
          </svg>
          <span className="v-scroll">↓ Scroll to learn more</span>
          <div className="v-strip-inner">
            <p className="v-strip-title">
              Built together.
              <br />{" "}
              Delivered on time.
            </p>
            <div className="v-stats">
              <div className="v-stat-item">
                <span className="v-stat">15</span>
                <span className="v-stat-label">Services</span>
              </div>
              <div className="v-stat-item">
                <span className="v-stat">13</span>
                <span className="v-stat-label">Products</span>
              </div>
              <div className="v-stat-item">
                <span className="v-stat">3</span>
                <span className="v-stat-label">Partner models</span>
              </div>
            </div>
            <Sprout />
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={menuRef}
          id="v-mobile-menu"
          className="v-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="v-mobile-top">
            <span className="v-brand">
              <Mark />
              <span>Techiedoods</span>
            </span>
            <button
              type="button"
              className="v-menu-btn is-close"
              aria-label="Close menu"
              onClick={() => {
                setMenuOpen(false);
                toggleRef.current?.focus();
              }}
            >
              <span />
            </button>
          </div>

          <nav className="v-mobile-links" aria-label="Mobile">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>

          <div className="v-mobile-foot">
            <span>Based in Chennai, working worldwide.</span>
            <a href="mailto:info@techiedoods.in">info@techiedoods.in</a>
          </div>
        </div>
      )}
    </section>
  );
}
