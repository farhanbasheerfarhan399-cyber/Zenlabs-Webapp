
import { HeroSection } from "@/components/home/HeroSection";
import { RealityCheckSection } from "@/components/home/RealityCheckSection";
import { DifferentiatorsSection } from "@/components/home/DifferentiatorsSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { InternshipSection } from "@/components/home/InternshipSection";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { BuildCycleSection } from "@/components/home/BuildCycleSection";
import { DayInLabSection } from "@/components/home/DayInLabSection";
import { ProofOfWorkSection } from "@/components/home/ProofOfWorkSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <RealityCheckSection />
      <DifferentiatorsSection />
      <CoursesSection />
      <InternshipSection />
      <ComparisonSection />
      <BuildCycleSection />
      <DayInLabSection />
      <ProofOfWorkSection />
      <CtaSection />
    </>
  );
}
