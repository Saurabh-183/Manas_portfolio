import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 md:px-12 bg-[#EDE6DA]">
      <div className="max-w-6xl mx-auto">

        <Reveal className="mb-16">
          <span className="font-mono text-[#B8975A] text-[0.68rem] tracking-[0.25em] uppercase">02 — Career</span>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-light mt-3 leading-tight">
            Work <em className="italic">Experience</em>
          </h2>
          <div className="w-16 h-0.5 bg-[#B8975A] mt-4" />
        </Reveal>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-0 md:left-[200px] top-0 bottom-0 w-px bg-[#B8975A]/20 hidden md:block" />

          <div className="flex flex-col gap-0">
            {data.experience.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 80}>
                <div className="relative grid grid-cols-1 md:grid-cols-[200px_1fr] gap-0 md:gap-12 py-10 border-b border-[#B8975A]/15 last:border-0">

                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-[196px] top-12 w-2 h-2 rounded-full bg-[#B8975A] ring-4 ring-[#EDE6DA]" />

                  {/* Left: date */}
                  <div className="md:pr-8 mb-4 md:mb-0 md:pt-1 md:text-right">
                    <span className="font-mono text-[#B8975A] text-[0.72rem] tracking-wide block">{exp.period}</span>
                    {exp.type === "Current" && (
                      <span className="inline-block mt-2 px-2 py-0.5 bg-[#B8975A] text-white font-mono text-[0.58rem] tracking-widest uppercase">
                        Current
                      </span>
                    )}
                  </div>

                  {/* Right: content */}
                  <div className="md:pl-12">
                    <h3 className="font-serif text-2xl font-medium text-[#0E0C0A] mb-0.5">{exp.company}</h3>
                    <p className="font-mono text-[#B8975A] text-[0.72rem] tracking-[0.12em] uppercase mb-4">{exp.title}</p>
                    <p className="font-sans text-[#6B6560] text-sm leading-relaxed mb-5 font-light italic border-l-2 border-[#B8975A]/30 pl-4">
                      {exp.summary}
                    </p>
                    <ul className="flex flex-col gap-2.5">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex gap-3 text-[#6B6560] text-sm leading-relaxed font-light">
                          <span className="text-[#B8975A] shrink-0 mt-1 text-xs">◆</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
