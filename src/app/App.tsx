import type { ReactNode } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Migration } from "./components/Migration";
import { Problem } from "./components/Problem";
import { HowItWorks } from "./components/HowItWorks";
import { Features } from "./components/Features";
import { AiAssistant } from "./components/AiAssistant";
import { LossCalculator } from "./components/LossCalculator";
import { DentalChart } from "./components/DentalChart";
import { Proof } from "./components/Proof";
import { FAQ } from "./components/FAQ";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { StickyCTA } from "./components/StickyCTA";
import { CarService } from "./components/CarService";
import { DEFAULT_SECTIONS, type SectionId, type Version } from "./versions";

const SECTIONS: Record<SectionId, (props: { version: Version | null }) => ReactNode> = {
  carService: CarService,
  proof: Proof,
  features: Features,
  assistant: AiAssistant,
  calculator: LossCalculator,
  migration: Migration,
  problem: Problem,
  how: HowItWorks,
  dental: DentalChart,
  faq: FAQ,
};

/** The page, or its version for the visitors of one ad (versions.ts). */
export default function App({ version = null }: { version?: Version | null }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation home={version?.path} />
      <main className="flex-1">
        <Hero version={version} />
        {(version?.sections ?? DEFAULT_SECTIONS).map((id) => {
          const Section = SECTIONS[id];
          return <Section key={id} version={version} />;
        })}
        <FinalCTA practiceType={version?.practiceType} />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
