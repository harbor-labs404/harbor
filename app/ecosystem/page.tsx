"use client";

import { Section, SectionTitle } from "@/components/Section";
import { Divider } from "@/components/Divider";
import { EcosystemMap } from "@/components/EcosystemMap";
import { MetricCard } from "@/components/MetricCard";
import Link from "next/link";

export default function EcosystemPage() {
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
            <Link href="/briefs" className="text-sm text-harbor-text/60 hover:text-harbor-text transition-colors">
              Dock Briefs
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
            Ecosystem Map
          </h2>
          <p className="font-sans text-lg text-harbor-text/60 leading-relaxed">
            A living topology of coordination relationships. Each node represents a project, 
            each edge a structural dependency or collaboration pathway. Updated as patterns emerge.
          </p>
        </div>
      </Section>

      <Divider />

      {/* Network Graph */}
      <Section className="max-w-7xl mx-auto px-8">
        <SectionTitle>Network Topology</SectionTitle>
        <EcosystemMap />
        
        <div className="mt-12 border border-harbor-border p-8">
          <h3 className="font-sans text-xs uppercase tracking-wider text-harbor-text/60 mb-6">
            Graph Interpretation
          </h3>
          <div className="space-y-4 text-sm text-harbor-text/60 leading-relaxed">
            <p>
              <strong className="text-harbor-text">Node Size:</strong> Indicates project maturity 
              and contributor density. Larger nodes represent established coordination points.
            </p>
            <p>
              <strong className="text-harbor-text">Edge Weight:</strong> Reflects dependency strength 
              and collaboration frequency. Thicker connections indicate critical pathways.
            </p>
            <p>
              <strong className="text-harbor-text">Clustering:</strong> Proximity suggests shared 
              infrastructure, common contributors, or coordinated development patterns.
            </p>
          </div>
        </div>
      </Section>

      <Divider />

      {/* Network Metrics */}
      <Section className="max-w-7xl mx-auto px-8">
        <SectionTitle>Network Metrics</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard label="Total Nodes" value={5} />
          <MetricCard label="Active Edges" value={5} />
          <MetricCard label="Network Density" value={0.4} />
          <MetricCard label="Avg Path Length" value={1.8} />
        </div>

        <div className="mt-12 border border-harbor-border p-8">
          <h3 className="font-sans text-xs uppercase tracking-wider text-harbor-text/60 mb-6">
            Structural Analysis
          </h3>
          <div className="space-y-4 text-sm text-harbor-text/60 leading-relaxed">
            <p>
              Network exhibits moderate clustering with emerging hub-and-spoke tendencies. 
              Protocol Core serves as primary coordination point, with OpenClaw and Mesh Network 
              forming secondary hubs.
            </p>
            <p>
              Current density (0.4) suggests room for coordination expansion without 
              introducing fragmentation risk. Average path length remains low, indicating 
              efficient information flow.
            </p>
            <p>
              Critical observation: No single point of failure detected at current scale. 
              Removal of any single node maintains network connectivity.
            </p>
          </div>
        </div>
      </Section>

      <Divider />

      {/* Methodology */}
      <Section className="py-20 max-w-4xl mx-auto px-8">
        <div className="border border-harbor-border p-12">
          <p className="font-sans text-sm text-harbor-text/60 uppercase tracking-wider mb-6">
            Methodology
          </p>
          <div className="space-y-4 text-sm text-harbor-text/60 leading-relaxed">
            <p>
              Graph construction based on multi-source analysis: shared dependencies 
              (package.json, cargo.toml), contributor overlap, coordination channels 
              (Discord, Telegram), and code reference patterns.
            </p>
            <p>
              Edge weights calculated from commit cross-references, issue mentions, 
              and observed synchronization patterns. Updated weekly.
            </p>
            <p>
              Node positioning uses force-directed layout optimized for structural 
              clarity rather than geographic or organizational hierarchy.
            </p>
          </div>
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
