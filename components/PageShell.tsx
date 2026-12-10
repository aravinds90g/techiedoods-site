import type { ReactNode } from "react";
import BackToTop from "./BackToTop";
import PageMotion from "./PageMotion";
import RouteCurtain from "./RouteCurtain";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <RouteCurtain />
      <SiteHeader />
      <PageMotion />
      <main id="main" className="page-main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
