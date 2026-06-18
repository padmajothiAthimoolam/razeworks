import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 header-glow border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        
        {/* Logo */}
       <a
  href="#top"
  className="flex items-center gap-3 group"
>
  <Image
    src="/images/logo.png"
    alt="Razeworks Logo"
    width={56}
    height={56}
    priority
    className="drop-shadow-[0_0_15px_rgba(34,211,238,0.35)] transition-transform duration-300 group-hover:scale-110"
  />

  <div className="flex flex-col leading-tight">
    <span className="text-2xl font-black bg-gradient-to-r from-emerald-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
      Razeworks
    </span>

    <span className="text-xs md:text-sm font-medium text-slate-500 tracking-wide">
      AI Software Development Company
    </span>
  </div>
</a>

        {/* Navigation */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">

          <a
            href="#about"
            className="px-4 py-2 rounded-full text-base font-semibold text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-emerald-500 hover:to-blue-600 transition-all duration-300"
          >
            About
          </a>

          <a
            href="#services"
            className="px-4 py-2 rounded-full text-base font-semibold text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-emerald-500 hover:to-blue-600 transition-all duration-300"
          >
            Services
          </a>

          <a
            href="#insights"
            className="px-4 py-2 rounded-full text-base font-semibold text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-emerald-500 hover:to-blue-600 transition-all duration-300"
          >
            Insights
          </a>

          <a
            href="#careers"
            className="px-4 py-2 rounded-full text-base font-semibold text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-emerald-500 hover:to-blue-600 transition-all duration-300"
          >
            Careers
          </a>

          <a
            href="#clients"
            className="px-4 py-2 rounded-full text-base font-semibold text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-emerald-500 hover:to-blue-600 transition-all duration-300"
          >
            Clients
          </a>

          <a
            href="#contact"
            className="ml-3 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-500 text-white font-bold shadow-lg hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </a>

      </div>
        </div>
      </nav>
    </header>
  );
}