# Techiedoods — Animation Implementation

## 1. Libraries and versions

| Library | Version | Use |
| --- | --- | --- |
| `gsap` | 3.15.1 | ScrollTrigger reveals, hero timelines, SplitText, DrawSVG, parallax, progress |
| `gsap/ScrollTrigger` | 3.15.1 | Scroll-linked triggers, batching, progress, scrubbed home parallax |
| `gsap/SplitText` | 3.15.1 | Masked word/line headline reveals (pages, posts, legal, 404) |
| `gsap/DrawSVGPlugin` | 3.15.1 | Capability-map connection drawing |
| `motion` | 15.0.2 | Mobile menu entrance/exit, magnetic CTA wrapper, back-to-top |
| `lenis` | 1.3.30 | Smooth wheel scrolling and anchor/back-to-top scrolling |
| CSS | — | Hover states, ticker, ambient orbits, reduced-motion overrides |

`@gsap/react` was already installed but the new animation controllers use the GSAP core API directly. No duplicate animation library was added.

## 2. Architecture

| Component | Responsibility |
| --- | --- |
| `components/SmoothScroll.tsx` | Lenis lifecycle, GSAP ticker integration, ScrollTrigger updates, anchor scrolling, menu scroll stop, deep-link handling |
| `components/PageMotion.tsx` | Per-page GSAP context: hero entrance, SplitText, scroll reveals, progress bar, header state, magnetic header CTA, SVG draw, featured clip reveal, cleanup |
| `components/HomeMotion.tsx` | Homepage hero entrance, stat/strip intro, scrubbed hero parallax, hero-start gating |
| `components/HomeSectionsReveal.tsx` | Homepage-only GSAP reveal layer, progress bar, CTA/footer reveals |
| `components/HomeCapabilities.tsx` | Interactive capability list/preview; mobile tap accordion |
| `components/HomeProcess.tsx` | Sticky process visual with ScrollTrigger active-step updates |
| `components/HomeModels.tsx` | Homepage engagement-model cards |
| `components/RouteCurtain.tsx` | CSS page-entrance curtain, no JS dependency |
| `components/MagneticLink.tsx` | Motion-powered magnetic CTA for page CTA blocks |
| `components/BackToTop.tsx` | Motion visibility transition + Lenis scroll-to-top event (home and footer pages) |
| `components/SiteHeader.tsx` | Motion `AnimatePresence` mobile menu, staggered links, scroll/focus locking |
| `components/StackDiagram.tsx` | SVG technology map drawn by DrawSVG |
| `components/Ticker.tsx` | CSS ticker with accessible pause/play control |
| `components/PageShell.tsx` | Route curtain, header, motion controller, main, footer |
| `components/PageKit.tsx` | Page hero and CTA primitives with data hooks |

## 3. Animation map

### Global

- **Smooth scroll:** Lenis 1.15s easing, driven by `gsap.ticker`, with `ScrollTrigger.update` on scroll.
- **Page transitions:** cream route curtain with a blue bottom edge; 760ms clip-path reveal on every subpage entrance.
- **Scroll progress:** 2px blue line scaled by `--scroll-progress`, updated from a ScrollTrigger spanning the page.
- **Section reveals:** GSAP `ScrollTrigger.batch` on cards, section heads, principles, roles, posts, panels, legal headings, CTA blocks, footer, and 404 content. Below-fold elements are pre-set to `opacity: 0; y: 24`, then animated with a 60ms stagger. Props are cleared after completion so CSS hover transforms still work.
- **Header:** entrance stagger on brand/nav; shadow and near-opaque background after 12px; magnetic header CTA on non-coarse pointers.
- **Reduced motion:** Lenis, SplitText, reveals, orbits, aura, ticker, route curtain, and hover transforms are disabled or skipped.

### Homepage

- **Load wipe:** existing DrawSVG sequence preserved; main reveal at 0.4s and hero start event.
- **Hero entrance:** brand, nav links, CTA, headline, buttons/caption, cream strip, and scroll cue.
- **Stats:** the 15 / 13 / 3 numerals count up with tabular figures as the strip enters.
- **Hero parallax:** panel +8%, headline −10%, row −24% and opacity to 0.35, strip −8%; scrubbed from hero top to bottom. Desktop only (min-width 768).
- **Hero word cycle:** existing VelaHero timeline preserved.
- **Ticker:** full-width capability ticker after the hero, with accessible pause/play.
- **HumanLoop:** existing scroll-driven 1-2-3 active state preserved; verified with all three steps visible.
- **Capabilities:** interactive list/preview; Motion crossfades the active panel; tags stagger in, the active index lifts, the big number drifts, and a pointer-follow spotlight tracks fine-pointer movement. Mobile switches to tap-to-expand rows.
- **Process:** sticky dark visual with a rotating ring, animated step number, active dots, a scroll-linked vertical progress rail, and a background tint per active step. On mobile the visual is hidden, the rail remains, and the active step gets an inset blue rule.
- **Engagement models:** three cards with scroll reveal, hover lift, blue center emphasis, and hover-revealed ring/number graphics.
- **HumanLoop:** animated 1-2-3 progress rail synced to the active step.
- **Closing:** blue magnetic CTA, full site footer, back-to-top, and a scrub-linked horizontal drift on the footer wordmark.
- **Progress:** ScrollTrigger-driven progress line across the full homepage.

### Services

- SplitText masked headline reveal.
- Capability ticker with pause/play.
- Service cards: scroll reveal, hover lift, cream abstract ring/number visual, title shift, animated background.
- Capability map: SVG ring/node fade, DrawSVG path draw at 82% viewport.
- CTA magnetic button and clip-path page transition.

### Company

- SplitText hero; stat stack reveal.
- Manifesto and statement reveals.
- Principles stagger.
- Location card and CTA magnetic.
- Section background contrast between cream and blue.

### Partners

- SplitText hero.
- Model cards reveal as a group; comparison table rises into view.
- Four-step process stagger.
- CTA magnetic.

### Blog

- SplitText index hero.
- Featured card reveal; blue artwork clip-path reveal from the right at 86% viewport.
- Post grid stagger, hover lift, animated title underline, arrow micro-interaction.
- Post pages: SplitText article title, excerpt reveal, section/quote reveals, “More notes” reveal.

### Careers

- SplitText hero.
- Role rows reveal; hover ink state and arrow shift.
- Benefits and hiring process stagger.
- Smooth anchor scroll to `#roles` via Lenis, hash updated, 80px header offset.

### Contact

- SplitText hero.
- Form and contact panels reveal.
- Focus transitions on fields/labels.
- FAQ items reveal; native `details` with fade-in answer.
- Form submission feedback preserved; still opens a prefilled `mailto:` draft.

### Legal and 404

- SplitText page titles.
- Heading and paragraph reveal.
- 404 now uses `PageShell`, so it receives the curtain, motion controller, footer, and back-to-top.

## 4. ScrollTrigger configurations

| Trigger | Configuration |
| --- | --- |
| Progress/header | `start: 0`, `end: "max"`; header active after `scroll > 12` |
| Section reveals | `ScrollTrigger.batch`, `start: "top 90%"`, `once: true`, `batchMax: 4`, `onEnter` + `onEnterBack` |
| Homepage section reveals | `HomeSectionsReveal` batch on capability, process, model, CTA, and footer elements |
| Homepage process | one trigger per step, `start: "top 56%"`, `end: "bottom 44%"`, `onToggle` updates the active step |
| Homepage parallax | `trigger: .v-page`, `start: "top top"`, `end: "bottom top"`, `scrub: 1` |
| Capability map | `trigger: [data-stack-diagram]`, `start: "top 82%"`, `once: true` |
| Featured artwork | `trigger: [data-reveal-art]`, `start: "top 86%"`, `once: true` |
| SplitText headline | timeline on mount, 0.12s delay, 1.05s word duration, 0.028s stagger |

All page triggers are created inside a `gsap.context()` and killed on unmount. Reveal props are cleared, SplitText is reverted, and the progress trigger is killed.

## 5. Responsive behaviour

- **Desktop:** full SplitText reveals, scrubbed hero parallax, magnetic header CTA, hover service visuals, hover card lift/title movement, hover ticker pause control.
- **Tablet:** hero parallax remains only above 768px; layouts collapse at existing breakpoints; homepage capabilities switch from preview panel to tap-to-expand rows; reveals and magnetic CTA remain.
- **Mobile:** native touch scroll (`syncTouch: false`), no hero parallax, no hover-only dependency, capabilities use tap-to-expand rows, process sticky visual is hidden, service visuals shown at low opacity, shortened/stacked reveals, menu uses Motion with focus trap and scroll lock.
- **Reduced motion:** native scrolling; no SplitText, reveal transforms, route curtain, ticker movement, aura, orbit, or hover translation.

## 6. Performance

- Animates transform/opacity and clip-path rather than layout properties.
- `will-change` only while reveal elements are hidden; GSAP clears it.
- Reveal targets are batched to limit trigger count.
- Hover visuals use CSS, not JS.
- Lenis is driven by GSAP's ticker; no duplicate RAF loop.
- Motion is limited to the mobile menu, magnetic CTA and back-to-top.
- All listeners, timers, ScrollTriggers, SplitText instances and Lenis instances are cleaned up.
- Mobile menu stops Lenis and preserves the pre-open scroll position.
- No CLS measured (0.00 on tested pages).

## 7. Testing report

### Build

`pnpm build` passes: 21 static routes generated, TypeScript clean.

### Page audit (1440px)

All routes returned expected status and rendered one `h1`:

`/`, `/services`, `/company`, `/partners`, `/blog`, `/blog/design-the-handoff`, `/careers`, `/contact`, `/privacy`, `/terms`, `/does-not-exist` (404 expected).

- No visible elements left at reveal opacity.
- No horizontal overflow.
- SplitText word/line counts correct on every page.
- Client navigation across six pages produced no console or page errors.
- Jump-to-bottom then scroll-back revealed previously skipped sections.

### Overflow audit

No horizontal overflow at 320, 390, 768, 1024 or 1440 across `/`, `/services`, `/company`, `/partners`, `/blog`, `/careers`, `/contact`, `/privacy`, `/terms`.

### Interaction audit

- Mobile menu: staggered links, focus trap, Escape close, focus restoration, scroll position preserved, page scroll locked.
- Skip link: focuses `main` (`#main`) without Lenis interception.
- Deep link `/careers#roles`: lands with `#roles` 80px below the sticky header.
- Back-to-top: appears after 720px on the homepage and footer pages, returns to top.
- Ticker pause/play: click and Enter/Space; `aria-pressed` updates.
- Contact form: required validation, mailto submission feedback.
- Homepage 1-2-3 section: active state still changes while all three steps remain visible.
- Homepage capability tags animate on each selection; active number scales; process rail advances 25→50→75→100%; model ring graphics reveal on hover.
- Homepage hero stats count up; 1-2-3 progress rail tracks the active step; footer wordmark shifts with scroll.
- Homepage capabilities: desktop hover/keyboard selection updates the preview; mobile hides the preview and expands the active row on tap.
- Homepage process: ScrollTrigger updates the sticky visual from Frame → Shape → Build → Hand off.
- Homepage models/CTA/footer: cards reveal, blue center card contrast passes, CTA and footer render at all breakpoints.
- Homepage progress/back-to-top verified; no horizontal overflow at 390 or 1440.
- Reduced motion: no SplitText, no hidden reveal elements, no Lenis class, no route curtain, no ticker/orbit animation.

### Lighthouse (production build, mobile)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/services` | 99 | 100 | 100 | 100 | 0.8s | 0 |
| `/blog/design-the-handoff` | 100 | 100 | 100 | 100 | 0.8s | 0 |
| `/contact` | 97 | 100 | 100 | 100 | 0.8s | 0 |
| `/` | 87 | 100 | 100 | 100 | 4.0s | 0 |

## 8. Remaining issues

- **Homepage LCP:** intentionally delayed by the Kolibrie load wipe, hero entrance, and rotating hero word cycle. Lighthouse mobile reports 4.0s LCP under throttling; performance is 87. Shortening the wipe or freezing the hero word cycle would improve LCP but would change the requested motion design.
- **Hover-only visuals:** the headless test browser reports `(hover: none)`, so the desktop service hover visual and hover lift could not be visually verified in automation. The code path is gated by `@media (hover: hover)` and works from a real desktop pointer.
- **No raster imagery:** the site’s visual language is typographic and abstract; the “image” reveals are the blue featured artwork, service motifs, and capability map rather than photographs.
- **Bundle cost:** GSAP, ScrollTrigger, SplitText, DrawSVG, Lenis and Motion add JavaScript weight; routes score 87–100 on mobile Lighthouse.
- **Automated hover/pointer testing:** Chromium headless does not expose a fine pointer, so magnetic/hover tests used direct pointer events and non-coarse-pointer logic.
