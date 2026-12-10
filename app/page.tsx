import BackToTop from "@/components/BackToTop";
import HomeCapabilities from "@/components/HomeCapabilities";
import HomeModels from "@/components/HomeModels";
import HomeMotion from "@/components/HomeMotion";
import HomeProcess from "@/components/HomeProcess";
import HumanLoop from "@/components/HumanLoop";
import LoadWipe from "@/components/LoadWipe";
import HomeSectionsReveal from "@/components/HomeSectionsReveal";
import SiteFooter from "@/components/SiteFooter";
import Ticker from "@/components/Ticker";
import VelaHero from "@/components/VelaHero";
import { PageCTA } from "@/components/PageKit";

export default function Page() {
  return (
    <>
      <LoadWipe />
      <HomeMotion />
      <HomeSectionsReveal />
      <main className="site-main">
        <VelaHero />
        <Ticker
          label="Capabilities"
          items={[
            "Web engineering",
            "Mobile products",
            "AI & ML",
            "Data science",
            "Cloud & platform",
            "Product design",
          ]}
        />
        <HumanLoop />
        <HomeCapabilities />
        <HomeProcess />
        <HomeModels />
        <PageCTA
          kicker="Bring us the brief"
          title={
            <>
              The messy version
              <br />
              is fine.
            </>
          }
          body="Tell us what is stuck, what is due, and what you have already tried. We will reply with the right questions and a rough shape for the work."
        />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
