const phases = [
  {
    phase: "01",
    title: "Front-End Excellence",
    description: "Build high-performance UIs from Figma → TypeScript. Master responsive design, component architecture, and state management.",
  },
  {
    phase: "02",
    title: "Back-End Mastery",
    description: "Secure APIs, relational databases, authentication, and scalability patterns. Build systems that handle real traffic.",
  },
  {
    phase: "03",
    title: "DevOps & AI",
    description: "Docker, CI/CD pipelines, cloud deployment, and LLM integration. Ship features with modern infrastructure.",
  },
  {
    phase: "04",
    title: "Capstone",
    description: "Deploy a real system to production. End-to-end ownership—from architecture to monitoring.",
  },
];

export function BuildCycleSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-narrow">
        <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4">
          Practical Syllabus
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          The Build Cycle
        </h2>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[1.125rem] top-0 bottom-0 w-px bg-border hidden md:block" />
          <div className="space-y-8">
            {phases.map((p, i) => (
              <div key={p.phase} className="flex gap-6 items-start">
                <div className="shrink-0 relative z-10">
                  <div className="h-9 w-9 rounded-full border-2 border-highlight bg-background flex items-center justify-center">
                    <span className="text-xs font-mono font-bold text-highlight">{p.phase}</span>
                  </div>
                </div>
                <div className="pb-2">
                  <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
