"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Arrow from "./Arrow";
import BrandMark from "./BrandMark";
import { NAV, SITE } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const lockedScrollRef = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.body.style.overflow;
    const lockedY = lockedScrollRef.current;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("td:menu-open"));

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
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
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });

    const restore = () => window.scrollTo(0, lockedY);
    const restoreTimers = [window.setTimeout(restore, 50), window.setTimeout(restore, 220)];
    let locking = false;
    const lockScroll = () => {
      if (locking || window.scrollY === lockedY) return;
      locking = true;
      window.scrollTo(0, lockedY);
      window.requestAnimationFrame(() => {
        locking = false;
      });
    };
    window.addEventListener("scroll", lockScroll, { passive: true });

    return () => {
      restoreTimers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("scroll", lockScroll);
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      window.dispatchEvent(new Event("td:menu-close"));
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <Link className="site-brand" href="/" aria-label="Techiedoods home">
            <BrandMark />
            <span>Techiedoods</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                className={`site-nav-link${isActive(item.href) ? " is-active" : ""}`}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="site-header-cta" href="/contact">
            Get a quote
            <Arrow />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="site-menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => {
              lockedScrollRef.current = window.scrollY;
              setMenuOpen(true);
            }}
          >
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={menuRef}
            id="site-mobile-menu"
            className="site-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="site-mobile-top">
              <Link
                className="site-brand"
                href="/"
                prefetch={false}
                onClick={() => setMenuOpen(false)}
              >
                <BrandMark />
                <span>Techiedoods</span>
              </Link>
              <button
                type="button"
                className="site-menu-btn is-close"
                aria-label="Close menu"
                onClick={() => {
                  setMenuOpen(false);
                  toggleRef.current?.focus({ preventScroll: true });
                }}
              >
                <span />
              </button>
            </div>

            <motion.nav
              className="site-mobile-links"
              aria-label="Mobile"
              initial={reduced ? false : "hidden"}
              animate="show"
              exit={reduced ? undefined : "exit"}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
                exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
              }}
            >
              {NAV.map((item) => (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                    },
                    exit: {
                      opacity: 0,
                      y: 10,
                      transition: { duration: 0.2 },
                    },
                  }}
                >
                  <Link
                    href={item.href}
                    prefetch={false}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    <span>{item.label}</span>
                    <Arrow />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                  },
                  exit: { opacity: 0, y: 10, transition: { duration: 0.2 } },
                }}
              >
                <Link href="/contact" prefetch={false} onClick={() => setMenuOpen(false)}>
                  <span>Contact</span>
                  <Arrow />
                </Link>
              </motion.div>
            </motion.nav>

            <motion.div
              className="site-mobile-foot"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32, duration: 0.4 }}
            >
              <span>{SITE.location}, working worldwide.</span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
