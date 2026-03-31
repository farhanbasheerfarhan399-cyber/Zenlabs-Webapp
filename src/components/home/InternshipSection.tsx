import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GitCommitHorizontal, Code2, Calendar, Globe } from "lucide-react";
import illustAgileTeam from "@/assets/illust-agile-team.png";

const highlights = [
  { icon: GitCommitHorizontal, text: "Daily GitHub commits" },
  { icon: Code2, text: "Senior engineer code reviews" },
  { icon: Calendar, text: "Weekly Agile sprints" },
  { icon: Globe, text: "Live production deployments" },
];

export function InternshipSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="hidden lg:flex justify-center">
            <img
              src={illustAgileTeam.src}
              alt="Agile team sprint"
              className="w-full max-w-sm rounded-xl"
            />
          </div>
          <div>
            <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4">
              The Build Cycle
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Not a Classroom.{" "}
              <span className="text-highlight">A War Room.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm mb-8">
              Interns work on ZenDev-monitored real projects. No simulations—real
              clients, real deadlines, real consequences.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((h) => (
                <div key={h.text} className="flex items-center gap-2.5">
                  <h.icon className="h-4 w-4 text-highlight shrink-0" />
                  <span className="text-sm text-foreground">{h.text}</span>
                </div>
              ))}
            </div>
            <div className="border-l-2 border-highlight pl-5 mb-8">
              <p className="text-sm text-muted-foreground italic">
                Outcome: A verified portfolio of live URLs and a performance-based
                recommendation from industry leads.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/internships">Learn about internships</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
