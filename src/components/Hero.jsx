import { ArrowRight, Play, ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900"
    >
      {/* Animated background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative container-max text-center px-4 sm:px-6 lg:px-8 animate-fade-in">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium mb-6 mt-12">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
          Available for new projects
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
          Nile{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Coders
          </span>
        </h1>

        <p className="text-xl sm:text-2xl font-light text-blue-200 mb-4">
          Building Scalable and Smart Web Solutions
        </p>

        <p className="max-w-2xl mx-auto text-gray-400 text-base sm:text-lg mb-12 leading-relaxed">
          We are a passionate team of developers crafting high-quality web
          applications using modern technologies — from MERN stack to PHP and
          beyond.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("projects")}
            className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
          >
            View Projects <ArrowRight size={18} />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="flex items-center gap-2 px-8 py-4 border border-gray-600 hover:border-blue-400 text-gray-300 hover:text-blue-400 font-semibold rounded-xl transition-all duration-300 hover:scale-105"
          >
            <Play size={16} /> Contact Us
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 mb-4 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: "6+", label: "Projects Built" },
            { value: "4+", label: "Team Members" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-black text-white">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-blue-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
