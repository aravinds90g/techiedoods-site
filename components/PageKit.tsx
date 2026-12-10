import type { ReactNode } from "react";
import Arrow from "./Arrow";
import MagneticLink from "./MagneticLink";
import { SITE } from "@/lib/site";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  actions?: ReactNode;
};

export function PageHero({ eyebrow, title, lede, actions }: PageHeroProps) {
  return (
    <section className="p-hero" data-page-hero>
      <div className="p-hero-inner">
        <div className="p-hero-copy">
          <p className="p-eyebrow">{eyebrow}</p>
          <h1 className="p-display">{title}</h1>
          <p className="p-lede">{lede}</p>
          {actions ? <div className="p-actions">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}

type PageCTAProps = {
  kicker?: string;
  title: ReactNode;
  body: string;
  actionLabel?: string;
  href?: string;
};

export function PageCTA({
  kicker = "Next step",
  title,
  body,
  actionLabel = "Start a project",
  href = "/contact",
}: PageCTAProps) {
  return (
    <section className="p-cta">
      <div className="p-cta-inner">
        <div className="p-cta-copy">
          <p className="p-kicker p-kicker--light">{kicker}</p>
          <h2 className="p-cta-title">{title}</h2>
        </div>
        <div className="p-cta-side">
          <p className="p-cta-body">{body}</p>
          <MagneticLink className="p-btn p-btn--cream" href={href}>
            {actionLabel}
            <Arrow />
          </MagneticLink>
          <a className="p-cta-email" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </div>
      </div>
      <div className="p-cta-orbit" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

export function SectionHead({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: ReactNode;
  body?: ReactNode;
}) {
  return (
    <div className="p-section-head">
      <div>
        <p className="p-kicker">{kicker}</p>
        <h2 className="p-h2">{title}</h2>
      </div>
      {body ? <div className="p-body">{body}</div> : null}
    </div>
  );
}
