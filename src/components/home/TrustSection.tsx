export function TrustSection() {
  return (
    <section className="section-padding bg-primary">
      <div className="container-narrow text-center">
        <p className="text-sm font-mono text-highlight tracking-widest uppercase mb-4">
          Backed by Industry
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Powered by ZenDev Software Technologies
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-sm mb-10">
          Zenlabs is the training division of an active IT firm with 20+ years of
          industry experience across India and Singapore. Our curriculum is
          designed by the same engineers who build production systems for
          enterprise clients.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { value: "20+", label: "Years of Industry Experience" },
            { value: "India & Singapore", label: "Engineering Offices" },
            { value: "Active IT Firm", label: "Not Just a Training Center" },
          ].map((item) => (
            <div key={item.label} className="border border-border rounded-lg p-5 bg-card">
              <p className="font-bold text-lg text-highlight mb-1">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
