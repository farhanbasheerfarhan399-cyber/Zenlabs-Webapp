import realityTutorialHell from "@/assets/reality-tutorial-hell.jpg";
import realityZenlabsSolution from "@/assets/reality-zenlabs-solution.jpg";

export function RealityCheckSection() {
  return (
    <section id="reality-check" className="section-padding border-b border-border">
      <div className="container-narrow">
        <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4 text-center">
          The Problem
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          The Reality Check
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tutorial Hell Card */}
          <div className="relative rounded-lg overflow-hidden border border-border group min-h-[400px]">
            <img
              src={realityTutorialHell.src}
              alt="Developer stuck in tutorial hell"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full p-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                The "Tutorial Hell" ends here.
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
                You've watched the videos. Built "To-Do" apps. But you're still terrified of a real production codebase.
              </p>
            </div>
          </div>

          {/* Zenlabs Solution Card */}
          <div className="relative rounded-lg overflow-hidden border border-accent/30 group min-h-[400px]">
            <img
              src={realityZenlabsSolution.src}
              alt="Zenlabs team collaborating on real projects"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full p-6">
              <h3 className="text-2xl md:text-3xl font-bold text-accent mb-3">
                The Zenlabs Solution
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
                We bridge the gap between "Student" and "Engineer" by placing you in real-time dev environments from Day 1.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
