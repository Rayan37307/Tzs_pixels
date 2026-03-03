const Metrics = () => {
  const stats = [
    { value: "150+", label: "Projects Delivered" },
    { value: "2+", label: "Years Active" },
    { value: "5+", label: "Countries Reached" },
    { value: "97%", label: "Client Satisfaction" }
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2">
              <div className="text-4xl md:text-5xl font-display font-black text-gradient-gold">{stat.value}</div>
              <div className="font-mono text-xs text-white/50 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
