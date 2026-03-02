"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#F7F3EE]/95 backdrop-blur-md shadow-sm border-b border-[#EDE6DA]" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center">
        <Link href="#hero" className="font-serif text-xl font-semibold tracking-wide text-[#0E0C0A] hover:text-[#B8975A] transition-colors">
          MT<span className="text-[#B8975A]">.</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex gap-8 list-none">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-sans text-[0.82rem] font-medium tracking-[0.06em] uppercase text-[#6B6560] hover:text-[#B8975A] transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="mailto:manas21jan@gmail.com"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-[#B8975A] text-white text-[0.78rem] font-medium tracking-widest uppercase hover:bg-[#8A6E3E] transition-colors"
        >
          Hire Me
        </a>

        {/* Mobile toggle */}
        <button className="md:hidden flex flex-col gap-1.5" onClick={() => setOpen(!open)}>
          <span className={`block w-6 h-px bg-[#0E0C0A] transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-[#0E0C0A] transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-[#0E0C0A] transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#F7F3EE] border-t border-[#EDE6DA] px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="font-sans text-sm font-medium tracking-widest uppercase text-[#6B6560] hover:text-[#B8975A] transition-colors">
              {l.label}
            </a>
          ))}
          <a href="mailto:manas21jan@gmail.com"
            className="inline-flex w-fit items-center gap-2 px-5 py-2.5 bg-[#B8975A] text-white text-[0.78rem] font-medium tracking-widest uppercase hover:bg-[#8A6E3E] transition-colors">
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
