import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <Reveal className="mb-16">
          <span className="font-mono text-[#B8975A] text-[0.68rem] tracking-[0.25em] uppercase">01 — Profile</span>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-light mt-3 leading-tight">
            About <em className="italic">Me</em>
          </h2>
          <div className="w-16 h-0.5 bg-[#B8975A] mt-4" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <Reveal>
            <p className="font-sans text-[#6B6560] text-base md:text-lg leading-[1.9] font-light">
              {data.personal.summary}
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {[
                { label: "Location", value: data.personal.location },
                { label: "Email", value: data.personal.email },
                { label: "Phone", value: data.personal.phone },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <span className="font-mono text-[#B8975A] text-[0.65rem] tracking-widest uppercase w-16 shrink-0 pt-1">{item.label}</span>
                  <span className="font-sans text-[#0E0C0A] text-sm">{item.value}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Skills */}
          <Reveal delay={100}>
            <div className="flex flex-col gap-8">
              {data.skills.map((group) => (
                <div key={group.category}>
                  <p className="font-mono text-[#B8975A] text-[0.65rem] tracking-[0.2em] uppercase mb-3">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item}
                        className="px-3 py-1.5 bg-white border border-[#EDE6DA] text-[#6B6560] text-[0.78rem] font-sans font-medium hover:border-[#B8975A] hover:text-[#B8975A] transition-colors cursor-default">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
