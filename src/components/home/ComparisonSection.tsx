import { Check, X } from "lucide-react";

const rows = [
  { feature: "Projects", typical: "Dummy / Tutorial", zenlabs: "Live Production" },
  { feature: "Feedback", typical: "Automated Tests", zenlabs: "Senior Code Reviews" },
  { feature: "Workflow", typical: "Solo / Self-paced", zenlabs: "Agile Team Sprints" },
  { feature: "Value", typical: "High Cost", zenlabs: "Industry-Led Pricing" },
  { feature: "Outcome", typical: "Certificate PDF", zenlabs: "Deployed Portfolio" },
];

export function ComparisonSection() {
  return (
    <section className="section-padding bg-primary">
      <div className="container-narrow">
        <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4 text-center">
          The Difference
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Why Zenlabs?
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full max-w-2xl mx-auto text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Feature</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Typical Training</th>
                <th className="text-left py-3 px-4 font-semibold text-highlight">Zenlabs</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="border-b border-border/50">
                  <td className="py-3.5 px-4 font-medium text-foreground">{row.feature}</td>
                  <td className="py-3.5 px-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <X className="h-3.5 w-3.5 text-destructive shrink-0" />
                      {row.typical}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-highlight shrink-0" />
                      {row.zenlabs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
