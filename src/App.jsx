import SiteNav from "./components/SiteNav.jsx";
import {
  BusinessUnits,
  ExecutiveChallenge,
  FeaturedProduct,
  FinalCta,
  HeroSection,
  InsightsPreview,
  SiteFooter,
  WhyQualessa,
} from "./components/HomeSections.jsx";

export default function App() {
  return (
    <>
      <SiteNav />
      <main>
        <HeroSection />
        <ExecutiveChallenge />
        <BusinessUnits />
        <WhyQualessa />
        <FeaturedProduct />
        <InsightsPreview />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
