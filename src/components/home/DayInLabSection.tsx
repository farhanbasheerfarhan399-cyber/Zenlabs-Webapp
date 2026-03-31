import illustWorkspace from "@/assets/illust-workspace.png";

const schedule = [
  { time: "09:30", activity: "Stand-up", description: "Daily sync with the engineering team" },
  { time: "10:00", activity: "Deep Work", description: "Focused coding on your current sprint ticket" },
  { time: "13:00", activity: "Senior Code Review", description: "Line-by-line feedback from lead engineers" },
  { time: "14:30", activity: "Pair Programming", description: "Collaborate with peers on complex problems" },
  { time: "16:30", activity: "Deployment", description: "Push to staging, run tests, ship to production" },
];

export function DayInLabSection() {
  return (
    <section className="section-padding bg-primary">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4">
              Experience
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              A Day Inside the Zenlabs Lab
            </h2>
            <div className="space-y-0">
              {schedule.map((item, i) => (
                <div key={item.time} className="flex gap-4 items-start py-3 border-b border-border/50 last:border-0">
                  <span className="text-xs font-mono text-muted-foreground w-12 shrink-0 pt-0.5">
                    {item.time}
                  </span>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">{item.activity}</h4>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <img
              src={illustWorkspace.src}
              alt="Developer workspace with multiple monitors"
              className="w-full max-w-sm rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
