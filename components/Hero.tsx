export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden text-white"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: "url('/images/ai-company-hero.png')",
        }}
      />

      {/* Dark Overlay */}
     <div className="absolute inset-0 bg-linear-to-r from-slate-950/60 via-slate-950/35 to-slate-950/10" />

      {/* Animated Glow */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="max-w-4xl animate-fade-up">

          <span className="inline-flex items-left px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 font-semibold mb-6">
            AI Software Development Company
          </span>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Transform Ideas Into
            <span className="block bg-linear-to-r from-emerald-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Intelligent AI Solutions
            </span>
          </h1>

          <p className="hero-description mt-8 max-w-3xl text-xl leading-9">
            Razeworks is a Canada-based technology company specializing in AI-powered
            software development, custom web applications, digital transformation,
            Generative AI, intelligent automation, and innovative digital solutions
            that help organizations accelerate growth, improve efficiency, and create
            meaningful community impact.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
                href="#contact"
                className="hero-primary-btn"
              >
                Start Your AI Journey
              </a>

            <a
              href="#services"
              className="px-8 py-4 rounded-xl border border-white/40 backdrop-blur-sm hover:bg-white/10 transition"
            >
              Explore Services
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-4xl font-black text-emerald-400">50+</h3>
              <p className="text-slate-300">Projects Delivered</p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-blue-400">95%</h3>
              <p className="text-slate-300">Client Satisfaction</p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-cyan-400">20+</h3>
              <p className="text-slate-300">AI Specialists</p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-purple-400">24/7</h3>
              <p className="text-slate-300">Support & Monitoring</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}