import { LanguageProvider } from "@/components/ui/LanguageContext";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { FeaturesBento } from "@/components/landing/FeaturesBento";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { HarvestSimulator } from "@/components/landing/HarvestSimulator";
import { MarketplacePreview } from "@/components/landing/MarketplacePreview";
import { UserRoles } from "@/components/landing/UserRoles";
import { MobileExperience } from "@/components/landing/MobileExperience";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ProblemSection />
          <FeaturesBento />
          <HowItWorks />
          <HarvestSimulator />
          <MarketplacePreview />
          <UserRoles />
          <MobileExperience />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
