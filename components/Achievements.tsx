import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 px-6 md:px-12 bg-[#0E0C0A] text-[#F7F3EE]">
      <div className="max-w-6xl mx-auto">

        <Reveal className="mb-16">
          <span className="font-mono text-[#B8975A] text-[0.68rem] tracking-[0.25em] uppercase">03 — Recognition</span>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-light mt-3 leading-tight">
            Key <em className="italic text-[#B8975A]">Achievements</em>
          </h2>
          <div className="w-16 h-0.5 bg-[#B8975A] mt-4" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 70}>
              <div className="group border border-white/8 p-8 hover:border-[#B8975A]/40 hover:bg-white/[0.02] transition-all duration-300 relative overflow-hidden">
                {/* Corner accent */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#B8975A]/30 group-hover:border-[#B8975A] transition-colors" />

                <div className="text-3xl mb-5">{a.icon}</div>
                <h3 className="font-serif text-xl font-medium text-[#F7F3EE] mb-3">{a.title}</h3>
                <p className="font-sans text-[#9B948E] text-sm leading-relaxed font-light">{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
