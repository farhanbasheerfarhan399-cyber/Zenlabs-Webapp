import illustPortfolio from "@/assets/illust-portfolio.png";

export function ProofOfWorkSection() {
  return (
    <section className="section-padding border-b border-border">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="hidden lg:flex justify-center">
            <img
              src={illustPortfolio.src}
              alt="Portfolio with GitHub activity and live deployments"
              className="w-full max-w-sm rounded-xl"
            />
          </div>
          <div>
            <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4">
              Proof of Work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              A Certificate Is a PDF.{" "}
              <br className="hidden sm:block" />
              <span className="text-highlight">A Portfolio Is a Career.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm mb-8">
              We don't hand you a PDF. You walk out with a GitHub profile full of
              commits, live URLs you can demo, and real deployments that prove
              you can ship.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { stat: "500+", label: "Graduates" },
                { stat: "92%", label: "Placement rate" },
                { stat: "₹8.4L", label: "Avg. CTC" },
                { stat: "40+", label: "Hiring partners" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-bold text-highlight">{item.stat}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
