"use client";
import { useReveal } from "@/lib/useReveal";

interface Props { children: React.ReactNode; className?: string; delay?: number; }

export default function Reveal({ children, className = "", delay = 0 }: Props) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
