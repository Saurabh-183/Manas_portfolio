import { data } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 bg-[#0E0C0A] border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <span className="font-serif text-[#9B948E] text-sm">
          © 2026 Manas Tiwari
        </span>
        <span className="font-mono text-[#6B6560] text-[0.65rem] tracking-wider uppercase">
          Senior HR Business Partner · {data.personal.location}
        </span>
      </div>
    </footer>
  );
}
