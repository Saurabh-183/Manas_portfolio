"use client";
import { data } from "@/lib/data";

export default function Hero() {
  const { personal, stats } = data;

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-[#0E0C0A] text-[#F7F3EE]"
    >
      {/* Textured background pattern */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(184,151,90,1) 40px, rgba(184,151,90,1) 41px),
            repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(184,151,90,1) 40px, rgba(184,151,90,1) 41px)`
        }}
      />

      {/* Gold accent — top right */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #B8975A 0%, transparent 70%)" }}
      />
      {/* Gold accent — bottom left */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full opacity-8"
        style={{ background: "radial-gradient(circle, #8A6E3E 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-28 pb-20 w-full">

        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8"
          style={{ animation: "fadeUp 0.9s 0.1s both" }}>
          <div className="w-12 h-px bg-[#B8975A]" />
          <span className="font-mono text-[#B8975A] text-[0.7rem] tracking-[0.25em] uppercase">
            Senior HR Business Partner
          </span>
        </div>

        {/* Name */}
        <h1 className="font-serif font-light leading-[0.92] mb-6 tracking-tight"
          style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)", animation: "fadeUp 0.9s 0.25s both" }}>
          Manas<br />
          <span className="italic text-[#B8975A]">Tiwari</span>
        </h1>

        {/* Divider */}
        <div className="w-full max-w-lg h-px bg-gradient-to-r from-[#B8975A] via-[#B8975A]/40 to-transparent mb-8"
          style={{ animation: "fadeIn 1.2s 0.5s both" }}
        />

        {/* Tagline */}
        <p className="font-sans font-light text-[#9B948E] text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
          style={{ animation: "fadeUp 0.9s 0.4s both" }}>
          {personal.summary.split('.')[0]}.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-16"
          style={{ animation: "fadeUp 0.9s 0.55s both" }}>
          <a href="#experience"
            className="px-8 py-3.5 bg-[#B8975A] text-[#0E0C0A] font-sans font-semibold text-sm tracking-widest uppercase hover:bg-[#D4B483] transition-colors">
            View Experience
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
            className="px-8 py-3.5 border border-[#B8975A]/40 text-[#B8975A] font-sans font-medium text-sm tracking-widest uppercase hover:border-[#B8975A] hover:bg-[#B8975A]/5 transition-all">
            LinkedIn Profile
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10"
          style={{ animation: "fadeUp 0.9s 0.7s both" }}>
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-4xl md:text-5xl font-light text-[#B8975A] leading-none mb-1">
                {s.value}
              </div>
              <div className="font-mono text-[#9B948E] text-[0.65rem] tracking-[0.2em] uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
        style={{ animation: "fadeIn 1s 1.5s both" }}>
        <div className="w-px h-12 bg-gradient-to-b from-[#B8975A] to-transparent" />
        <span className="font-mono text-[#9B948E] text-[0.6rem] tracking-[0.2em] uppercase">Scroll</span>
      </div>
    </section>
  );
}
