"use client";

import { Section, SectionTitle } from "@/components/Section";
import { Divider } from "@/components/Divider";
import { BriefsList } from "@/components/BriefsList";
import { MOCK_BRIEFS } from "@/lib/mock-data";
import Link from "next/link";

export default function BriefsPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-harbor-border">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <Link href="/">
            <h1 className="font-serif text-2xl text-harbor-text hover:text-harbor-text/80 transition-colors cursor-pointer">
              Harbor
            </h1>
          </Link>
          <nav className="flex gap-8">
            <Link href="/ecosystem" className="text-sm text-harbor-text/60 hover:text-harbor-text transition-colors">
              Ecosystem Map
            </Link>
            <Link href="/dock-room" className="text-sm text-harbor-text/60 hover:text-harbor-text transition-colors">
              Dock Room
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <Section className="pt-32 pb-16 max-w-7xl mx-auto px-8">
        <div className="max-w-3xl">
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-harbor-text mb-6 tracking-tight">
            Dock Briefs
          </h2>
          <p className="font-sans text-lg text-harbor-text/60 leading-relaxed">
            In-depth research and analysis on coordination patterns, structural dependencies, 
            and emerging dynamics within distributed ecosystems. Each brief represents weeks 
            of observation and synthesis.
          </p>
        </div>
      </Section>

      <Divider />

      {/* Briefs List */}
      <Section className="max-w-7xl mx-auto px-8">
        <SectionTitle>Published Research</SectionTitle>
        <BriefsList briefs={MOCK_BRIEFS} />
      </Section>

      <Divider />

      {/* Archive Notice */}
      <Section className="py-20 max-w-4xl mx-auto px-8">
        <div className="border border-harbor-border p-12 text-center">
          <p className="font-sans text-sm text-harbor-text/60 uppercase tracking-wider mb-4">
            Research Archive
          </p>
          <p className="font-sans text-harbor-text/60 leading-relaxed">
            Additional briefs are available to registered researchers and coordination 
            partners. For archive access, contact us through established channels.
          </p>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-harbor-border py-12 mt-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-xs text-harbor-text/40 uppercase tracking-wider">
              Harbor © {new Date().getFullYear()}
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://x.com/haarborlabs.cc"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs text-harbor-text/40 uppercase tracking-wider hover:text-harbor-text/70 transition-colors"
              >
                X / Twitter
              </a>
              <span className="text-harbor-text/20">·</span>
              <a
                href="https://github.com/harbor-labs404/harbor"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs text-harbor-text/40 uppercase tracking-wider hover:text-harbor-text/70 transition-colors"
              >
                GitHub
              </a>
              <span className="text-harbor-text/20">·</span>
              <Link href="/" className="font-sans text-xs text-harbor-text/40 uppercase tracking-wider hover:text-harbor-text/60 transition-colors">
                ← Back to Main
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
