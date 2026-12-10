import Link from "next/link";
import Arrow from "./Arrow";
import BrandMark from "./BrandMark";
import { NAV, SITE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-intro">
            <Link className="site-footer-brand" href="/" aria-label="Techiedoods home">
              <BrandMark tone="light" />
              <span>Techiedoods</span>
            </Link>
            <p className="site-footer-line">
              Cost-effective, tailored technology and business solutions. Built together,
              delivered on time.
            </p>
            <a className="site-footer-email" href={`mailto:${SITE.email}`}>
              {SITE.email}
              <Arrow />
            </a>
          </div>

          <div className="site-footer-cols">
            <div className="site-footer-col">
              <h3>Explore</h3>
              {NAV.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="site-footer-col">
              <h3>Work with us</h3>
              <Link href="/contact">Start a project</Link>
              <Link href="/partners">Engagement models</Link>
              <a href={`mailto:${SITE.careersEmail}`}>Careers inbox</a>
              <p>
                {SITE.location}
                <br />{" "}
                Working worldwide
              </p>
            </div>
          </div>
        </div>

        <div className="site-footer-word" aria-hidden="true">
          Techiedoods
        </div>

        <div className="site-footer-bottom">
          <span>© 2026 Techiedoods. All rights reserved.</span>
          <span>Chennai, India · Working worldwide</span>
          <span className="site-footer-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
