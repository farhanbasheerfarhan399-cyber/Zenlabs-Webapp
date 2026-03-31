import { Zap, DollarSign, Globe } from "lucide-react";

const differentiators = [
  {
    icon: Zap,
    title: "Real-Time Execution",
    description:
      "No dummy projects. You work on modules that actually go live under ZenDev umbrella.",
  },
  {
    icon: DollarSign,
    title: 'No "Bootcamp Tax"',
    description:
      'We aren\'t a "Bootcamp" with 10× markup. We are an IT firm building our own talent pipeline.',
  },
  {
    icon: Globe,
    title: "The 2026 Tech Stack",
    description:
      "Master the tools the industry is hiring for: React 19, Next.js, Bun, PostgreSQL, and AI-Agent Integration.",
  },
];

export function DifferentiatorsSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-narrow">
        <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4 text-center">
          Why Us
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Our Key Differentiators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {differentiators.map((item) => (
            <div
              key={item.title}
              className="border border-border rounded-lg p-8 bg-card hover:border-highlight/40 transition-colors"
            >
              <item.icon className="h-10 w-10 text-highlight mb-6" />
              <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
