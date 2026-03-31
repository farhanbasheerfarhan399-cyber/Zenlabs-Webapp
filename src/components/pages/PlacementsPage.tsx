import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import interviewImg from "@/assets/placement-interview.jpg";

const stats = [
  { value: "500+", label: "Graduates placed" },
  { value: "92%", label: "Placement rate within 90 days" },
  { value: "₹8.4L", label: "Average starting CTC" },
  { value: "₹24L", label: "Highest CTC offered" },
];

const companyTypes = [
  "Product-based startups (Series A–C)",
  "Mid-size SaaS companies",
  "Enterprise IT consulting firms",
  "Fintech and healthtech companies",
  "Developer tools companies",
];

const roles = [
  { title: "Frontend Engineer", percent: 30 },
  { title: "Backend Engineer", percent: 25 },
  { title: "Full-Stack Developer", percent: 28 },
  { title: "DevOps / SRE", percent: 10 },
  { title: "AI / ML Engineer", percent: 7 },
];

export default function PlacementsPage() {
  return (
    <>
      <section className="section-padding !pt-24">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Placements &amp; Outcomes</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We measure success by one metric: can our graduates contribute meaningfully 
                to an engineering team within their first month?
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={interviewImg.src} 
                alt="Professional in interview setting" 
                className="rounded-lg border shadow-xl w-full h-72 object-cover"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat) => (
              <div key={stat.label} className="border rounded-lg p-6 text-center bg-card">
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            {/* Where grads work */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Where our graduates work</h2>
              <ul className="space-y-3">
                {companyTypes.map((type) => (
                  <li key={type} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-highlight mt-2 shrink-0" />
                    <span className="text-muted-foreground">{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Role distribution */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Role distribution</h2>
              <div className="space-y-4">
                {roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{role.title}</span>
                      <span className="text-muted-foreground">{role.percent}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-surface overflow-hidden">
                      <div
                        className="h-full rounded-full bg-highlight"
                        style={{ width: `${role.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border rounded-lg bg-surface p-8 md:p-12 text-center">
            <h2 className="text-2xl font-bold mb-3">Our placement guarantee</h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-6">
              If you complete the full program and don't receive an offer within 90 days, 
              we refund 100% of your tuition. No conditions.
            </p>
            <Button variant="highlight" size="lg" asChild>
              <Link href="/contact">Get Started <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
