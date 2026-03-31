import Link from "next/link";

import { Button } from "@/components/ui/button";
import { TerminalAnimation } from "@/components/layout/TerminalAnimation";
import { ArrowRight, GitBranch, GitPullRequest, Terminal, Shield } from "lucide-react";
import officeImg from "@/assets/it-office.jpg";

const workflow = [
  {
    icon: GitBranch,
    title: "Branch & Build",
    description: "Work on feature branches in real repositories. Every intern owns a slice of the product.",
  },
  {
    icon: GitPullRequest,
    title: "Code Reviews",
    description: "Submit pull requests reviewed by senior engineers. Learn to write code that passes scrutiny.",
  },
  {
    icon: Terminal,
    title: "CI/CD Pipelines",
    description: "Your code goes through automated tests, linting, and staging deploys. Just like production.",
  },
  {
    icon: Shield,
    title: "Ship to Production",
    description: "See your work go live. Understand monitoring, rollbacks, and what it means to be on-call.",
  },
];

export default function InternshipsPage() {
  return (
    <>
      <section className="section-padding !pt-24">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Internship Program</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our internships replicate the actual day-to-day of a software engineering team.
                No busywork. No presentations. Just engineering.
              </p>
            </div>
            <div className="hidden lg:block">
              <img
                src={officeImg.src}
                alt="Modern IT office workspace"
                className="rounded-lg border shadow-xl w-full h-72 object-cover"
              />
            </div>
          </div>

          {/* Workflow */}
          <div className="mb-20">
            <h2 className="text-2xl font-bold mb-8">How it works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {workflow.map((step, i) => (
                <div key={step.title} className="relative border rounded-lg p-6 bg-card">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <step.icon className="h-5 w-5 text-highlight" />
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* What you'll experience */}
          <div className="border rounded-lg bg-primary text-primary-foreground p-8 md:p-12 mb-20">
            <h2 className="text-2xl font-bold mb-6">What you'll experience</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {[
                "Daily standups and sprint planning",
                "Working within a monorepo or microservices architecture",
                "Writing documentation and technical specs",
                "Pair programming sessions with mentors",
                "On-call rotation for staging environments",
                "Retrospectives and post-mortems",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 py-2">
                  <div className="h-2 w-2 rounded-full bg-highlight mt-1.5 shrink-0" />
                  <span className="text-sm text-primary-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal Demo + Duration & format */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            <div className="hidden lg:block">
              <h2 className="text-2xl font-bold mb-6">Real engineering workflows</h2>
              <TerminalAnimation className="w-full" />
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold lg:hidden">Program details</h2>
              {[
                { label: "Duration", value: "8–12 weeks", sub: "Full-time commitment" },
                { label: "Format", value: "Hybrid", sub: "On-site + remote" },
                { label: "Cohort Size", value: "20 interns", sub: "Per cycle" },
              ].map((item) => (
                <div key={item.label} className="border rounded-lg p-6 text-center bg-card">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">{item.label}</p>
                  <p className="text-2xl font-bold mb-1">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Button variant="highlight" size="lg" asChild>
              <Link href="/contact">Apply for Internship <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
