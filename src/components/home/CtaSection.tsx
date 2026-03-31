import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

export function CtaSection() {
  return (
    <section className="section-padding">
      <div className="container-narrow text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Turn "Hello World"{" "}
          <br className="hidden sm:block" />
          into a Career?
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8 text-sm">
          Limited cohorts. High-intensity mentorship.{" "}
          No fluff—just engineering.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Button variant="highlight" size="lg" asChild>
            <Link href="/contact">
              Apply to Zenlabs <Rocket className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/courses">Explore the Labs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
