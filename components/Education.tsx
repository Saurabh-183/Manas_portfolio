import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 md:px-12 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto">

        <Reveal className="mb-16">
          <span className="font-mono text-[#B8975A] text-[0.68rem] tracking-[0.25em] uppercase">04 — Credentials</span>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-light mt-3 leading-tight">
            Education &amp; <em className="italic">Certifications</em>
          </h2>
          <div className="w-16 h-0.5 bg-[#B8975A] mt-4" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Education */}
          <Reveal>
            <h3 className="font-mono text-[#B8975A] text-[0.68rem] tracking-[0.2em] uppercase mb-8">Academic</h3>
            <div className="flex flex-col gap-6">
              {data.education.map((edu) => (
                <div key={edu.degree}
                  className="group p-6 border border-[#EDE6DA] hover:border-[#B8975A]/40 bg-white hover:shadow-md transition-all duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-serif text-xl font-medium text-[#0E0C0A]">{edu.degree}</h4>
                    <span className="font-mono text-[#B8975A] text-[0.65rem] tracking-wide">{edu.year}</span>
                  </div>
                  <p className="font-sans text-[#6B6560] text-sm mb-1">{edu.institute}</p>
                  <div className="flex gap-3 mt-3">
                    <span className="px-2.5 py-1 bg-[#F7F3EE] border border-[#EDE6DA] font-mono text-[0.62rem] text-[#9B948E] tracking-wide uppercase">
                      {edu.university}
                    </span>
                    <span className="px-2.5 py-1 bg-[#B8975A]/10 border border-[#B8975A]/20 font-mono text-[0.62rem] text-[#B8975A] tracking-wide uppercase">
                      {edu.division}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Certifications */}
          <Reveal delay={100}>
            <h3 className="font-mono text-[#B8975A] text-[0.68rem] tracking-[0.2em] uppercase mb-8">Certifications</h3>
            <div className="flex flex-col gap-4">
              {data.certifications.map((cert, i) => (
                <a key={cert.name} href={cert.link} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 border border-[#EDE6DA] bg-white hover:border-[#B8975A]/50 hover:shadow-sm transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#B8975A]/10 flex items-center justify-center shrink-0">
                      <span className="font-mono text-[#B8975A] text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div>
                      <p className="font-sans text-[#0E0C0A] text-sm font-medium">{cert.name}</p>
                      <p className="font-mono text-[#B8975A] text-[0.62rem] tracking-wider uppercase mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[0.62rem] text-[#9B948E] group-hover:text-[#B8975A] transition-colors flex items-center gap-1">
                    View <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
