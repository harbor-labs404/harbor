import React from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

export function Section({ children, className = "" }: SectionProps) {
  return (
    <section className={`py-24 ${className}`}>
      {children}
    </section>
  );
}

export function SectionTitle({ children, className = "" }: SectionProps) {
  return (
    <h2 className={`font-sans text-xs uppercase tracking-widest text-harbor-text/60 mb-12 ${className}`}>
      {children}
    </h2>
  );
}
