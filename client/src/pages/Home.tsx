/**
 * 30secondtoSite Landingpage
 * Design: Apple-Inspired Editorial
 * Farben: Primary Blue #3688D5, Deep Blue #14428B, Ink #0D1114, Carbon #353C45, Steel #59646D, Off-White #E1E8F0
 */

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Benefits from "@/components/Benefits";
import TargetAudience from "@/components/TargetAudience";
import ProgressBar from "@/components/ProgressBar";
import Examples from "@/components/Examples";
import WhatYouGet from "@/components/WhatYouGet";
import Testimonials from "@/components/Testimonials";
import Comparison from "@/components/Comparison";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Benefits />
        <TargetAudience />
        <ProgressBar />
        <Examples />
        <WhatYouGet />
        <Testimonials />
        <Comparison />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
