import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg-new.png";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen w-full flex flex-col justify-end"
      style={{
        backgroundImage: `url(${heroBg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-background/60" />
      {/* Black gradient at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />

      <div className="py-24 px-8 md:px-12 lg:px-16 relative z-10">
        <div className="max-w-3xl">
          <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-6">
            A ZenDev&apos;s Division &bull; Industry-Led &bull; Cost-Effective
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[3.75rem] font-bold leading-[1.08] mb-6 text-foreground">
            Build Real Skills. <br />
            <span className="text-highlight">Land Your Dream Tech Career.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">
            Most bootcamps sell videos. We give you a terminal, a team, and a real production codebase under{" "}
            <strong className="text-foreground">ZenDev Software Technologies</strong>.
          </p>
          <div className="flex gap-4 flex-wrap items-center mb-12">
            <Button variant="highlight" size="lg" asChild>
              <Link href="/contact">
                Start Your Sprint <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="lg" className="text-muted-foreground hover:text-foreground" asChild>
              <a href="#reality-check">
                Why We&apos;re Different <ChevronDown className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
