import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  const { personal } = data;
  return (
    <section id="contact" className="py-28 px-6 md:px-12 bg-[#EDE6DA]">
      <div className="max-w-6xl mx-auto">

        <Reveal className="mb-16">
          <span className="font-mono text-[#B8975A] text-[0.68rem] tracking-[0.25em] uppercase">05 — Connect</span>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-light mt-3 leading-tight">
            Get in <em className="italic">Touch</em>
          </h2>
          <div className="w-16 h-0.5 bg-[#B8975A] mt-4" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          <Reveal>
            <p className="font-sans text-[#6B6560] text-lg leading-relaxed font-light mb-10">
              Open to senior HR leadership roles, strategic HRBP opportunities, and consulting engagements. Let&apos;s build people-first organizations together.
            </p>

            <div className="flex flex-col gap-4">
              {[
                { icon: "✉", label: "Email", value: personal.email, href: `mailto:${personal.email}` },
                { icon: "📞", label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
                { icon: "📍", label: "Location", value: personal.location, href: "#" },
                { icon: "⬡", label: "LinkedIn", value: "linkedin.com/in/hrmanastiwari", href: personal.linkedin },
              ].map((item) => (
                <a key={item.label} href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 p-4 bg-white border border-[#EDE6DA] hover:border-[#B8975A]/40 hover:shadow-sm transition-all duration-300">
                  <span className="text-lg w-8 text-center">{item.icon}</span>
                  <div>
                    <p className="font-mono text-[#B8975A] text-[0.6rem] tracking-widest uppercase">{item.label}</p>
                    <p className="font-sans text-[#0E0C0A] text-sm font-medium group-hover:text-[#B8975A] transition-colors">{item.value}</p>
                  </div>
                  <span className="ml-auto font-mono text-[#9B948E] text-xs group-hover:text-[#B8975A] group-hover:translate-x-1 transition-all">→</span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bg-[#0E0C0A] p-10 relative overflow-hidden">
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#B8975A]/30" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-[#B8975A]/30" />

              <p className="font-mono text-[#B8975A] text-[0.65rem] tracking-[0.25em] uppercase mb-6">Profile Summary</p>
              <div className="space-y-4">
                {[
                  { label: "Expertise", value: "HRBP · HR Ops · POSH · Talent" },
                  { label: "Industries", value: "Retail · Tech · IT Services" },
                  { label: "Systems", value: "GreytHR · Keka · Workday · BIPO" },
                  { label: "Scope", value: "APAC · France · Turkey · India" },
                  { label: "Availability", value: "Open to Opportunities" },
                ].map((row) => (
                  <div key={row.label} className="flex gap-4 py-3 border-b border-white/5 last:border-0">
                    <span className="font-mono text-[#9B948E] text-[0.65rem] tracking-wider uppercase w-24 shrink-0 pt-0.5">{row.label}</span>
                    <span className="font-sans text-[#F7F3EE] text-sm">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
