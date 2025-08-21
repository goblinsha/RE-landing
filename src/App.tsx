import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { SiteHeader } from "./components/site-header";
import { LandingHero } from "./components/landing-hero";
import { WhyWrong } from "./components/why-wrong";
import { Testimonials } from "./components/testimonials";
import { ProgramIncluded } from "./components/program-included";
import { Pricing } from "./components/pricing";
import { Guarantee } from "./components/guarantee";
import { TwoPaths } from "./components/two-paths";
import { AboutRoy } from "./components/about-roy";
import { FinalCTA } from "./components/final-cta";
import { SiteFooter } from "./components/site-footer";
import { CheckoutSheet } from "./components/checkout-sheet";

export default function App() {
  const [open, setOpen] = useState(false);
  const onCTAClick = () => setOpen(true);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Toaster />
      <SiteHeader onCTAClick={onCTAClick} />
      <main>
        <LandingHero onCTAClick={onCTAClick} />
        <WhyWrong />
        <Testimonials />
        <ProgramIncluded onCTAClick={onCTAClick} />
        <Pricing onCTAClick={onCTAClick} />
        <Guarantee />
        <TwoPaths />
        <AboutRoy onCTAClick={onCTAClick} />
        <FinalCTA onCTAClick={onCTAClick} />
      </main>
      <SiteFooter />
      <CheckoutSheet open={open} onOpenChange={setOpen} />
    </div>
  );
}