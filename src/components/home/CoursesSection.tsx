import Link from "next/link";
import { ArrowRight } from "lucide-react";

const tracks = [
  {
    id: "01",
    title: "Modern Front-End Developer",
    stack: [
      "React.JS",
      "Next.js",
      "Tailwindcss",
      "HTML",
      "CSS",
      "Angular.JS",
      "Javascript",
      "Typescript",
      "Figma",
      "VS Code",
      "GitHub",
      "Netlify",
    ],
    focus: "UX & Performance",
    outcome: "Pixel-perfect UI and UX",
  },
  {
    id: "02",
    title: "Scalable Back-End Developer",
    stack: [
      "Node.js",
      "PostgreSQL",
      "Javascript",
      "Typescript",
      "Databases",
      "MongoDB",
      "DynamoDB",
      "ORM",
      "Python",
      "Express",
      "MySQL",
      "JWT",
      "Postman",
      "AWS",
      "Docker",
    ],
    focus: "Security, Speed, Multi-tenancy",
    outcome: "Real-time production API engine",
  },
  {
    id: "03",
    title: "Full Stack Developer",
    stack: [
      "Javascript",
      "TypeScript",
      "DataBases",
      "MongoDB",
      "DynamoDB",
      "React.js",
      "Next.js",
      "TailwindCss",
      "HTML",
      "CSS",
      "Angular.JS",
      "ORM",
      "Docker",
      "Node.js",
      "Express",
      "AWS",
      "GitHub Actions",
      "Jest",
    ],
    focus: "Full Stack + Deployment",
    outcome: "Production-ready full-stack platform",
  },
  {
    id: "04",
    title: "Mobile App Developer",
    stack: [
      "React Native",
      "Flutter",
      "Firebase",
      "Expo",
      "Dart",
      "Redux",
      "Android Studio",
      "Xcode",
      "Figma",
      "Play Store",
    ],
    focus: "Cross-Platform & UX",
    outcome: "Published iOS & Android app",
  },
];

export function CoursesSection() {
  return (
    <section className="section-padding bg-primary">
      <div className="container-narrow">
        <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4">
          Learning Tracks
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Choose Your Engineering Path
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl text-sm">
          Four specialized tracks designed for high-impact engineering roles.
          Not marketing tiles—real production stacks.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tracks.map((track) => (
            <div
              key={track.id}
              className="border border-border rounded-lg bg-card p-6 flex flex-col hover:border-highlight/40 transition-colors"
            >
              <span className="text-xs font-mono text-muted-foreground mb-3">
                Track {track.id}
              </span>
              <h3 className="font-semibold text-lg mb-4 leading-tight">
                {track.title}
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {track.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2 py-0.5 rounded bg-secondary text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {/* Stack includes all technologies and tools */}
              <div className="mt-auto space-y-3 text-sm">
                <div>
                  <span className="text-muted-foreground block text-xs">Focus</span>
                  <span className="text-foreground font-medium">{track.focus}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-xs">Outcome</span>
                  <span className="text-foreground font-medium">{track.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/courses" className="text-sm text-highlight hover:underline inline-flex items-center gap-1">
            View full curriculum <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
