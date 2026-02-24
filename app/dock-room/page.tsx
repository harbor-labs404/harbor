"use client";

import { useAccount } from "wagmi";
import { Section, SectionTitle } from "@/components/Section";
import { Divider } from "@/components/Divider";
import { WalletConnect } from "@/components/WalletConnect";
import { MetricCard } from "@/components/MetricCard";
import { isAddressAllowed } from "@/lib/allowlist";
import Link from "next/link";

function DockRoomContent({ address }: { address: string }) {
  const hasAccess = isAddressAllowed(address);
  
  if (!hasAccess) {
    return (
      <Section className="py-32 max-w-4xl mx-auto px-8 text-center">
        <div className="border border-harbor-border p-12">
          <p className="font-sans text-harbor-text/60 text-sm uppercase tracking-wider mb-4">
            Access Status
          </p>
          <p className="font-serif text-2xl text-harbor-text">
            Pending clearance.
          </p>
          <p className="font-sans text-sm text-harbor-text/40 mt-6">
            Your address is not currently on the allowlist.
          </p>
        </div>
      </Section>
    );
  }
  
  return (
    <>
      <Section className="pt-20 max-w-7xl mx-auto px-8">
        <SectionTitle>Advanced Ecosystem Metrics</SectionTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <MetricCard
            label="Network Coherence"
            value={87.3}
          />
          <MetricCard
            label="Capital Efficiency"
            value={72.1}
          />
          <MetricCard
            label="Coordination Lag"
            value={3.2}
            unit="days"
          />
          <MetricCard
            label="Resilience Score"
            value={91.5}
          />
        </div>
        
        <div className="border border-harbor-border p-8">
          <h3 className="font-sans text-xs uppercase tracking-wider text-harbor-text/60 mb-6">
            Structural Analysis
          </h3>
          <div className="space-y-4 text-harbor-text/80 font-sans text-sm leading-relaxed">
            <p>
              Cross-protocol dependency mapping reveals three critical juncture points
              where coordination failures would cascade. Primary risk vector identified
              in authentication layer shared by 73% of ecosystem projects.
            </p>
            <p>
              Contributor network analysis shows emerging cluster formation around
              infrastructure primitives. Density increasing +12% week-over-week.
              Potential for accelerated coordination if properly channeled.
            </p>
            <p>
              Capital flow patterns indicate shift from speculative to utility-driven
              allocation. 68% of recent funding rounds tied to specific technical
              deliverables rather than token launches.
            </p>
          </div>
        </div>
      </Section>
      
      <Divider />
      
      <Section className="max-w-7xl mx-auto px-8">
        <SectionTitle>Early Coordination Reports</SectionTitle>
        
        <div className="space-y-0">
          {[
            {
              title: "Shared Infrastructure Dependencies",
              date: "2024-02-23",
              summary: "Mapping critical dependencies across ecosystem projects. Identifying single points of failure and coordination opportunities.",
            },
            {
              title: "Contributor Flow Dynamics",
              date: "2024-02-21",
              summary: "Analysis of developer movement between projects. Tracking knowledge transfer patterns and potential fragmentation risks.",
            },
            {
              title: "Governance Mechanism Convergence",
              date: "2024-02-19",
              summary: "Emerging patterns in decision-making structures. Common primitives and divergent approaches across major protocols.",
            },
          ].map((report, index, array) => (
            <div key={index}>
              <div className="py-8 hover:bg-harbor-text/[0.02] transition-colors cursor-pointer">
                <div className="flex items-baseline justify-between mb-3">
                  <div className="text-xs uppercase tracking-widest text-harbor-text/40 font-sans">
                    Coordination Report
                  </div>
                  <div className="text-xs font-mono text-harbor-text/40">
                    {new Date(report.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                </div>
                <h3 className="text-xl font-serif text-harbor-text mb-3">
                  {report.title}
                </h3>
                <p className="text-sm text-harbor-text/60 leading-relaxed font-sans">
                  {report.summary}
                </p>
              </div>
              {index < array.length - 1 && (
                <div className="h-px bg-harbor-border" />
              )}
            </div>
          ))}
        </div>
      </Section>
      
      <Divider />
      
      <Section className="py-20 max-w-7xl mx-auto px-8">
        <div className="border border-harbor-border p-8">
          <h3 className="font-sans text-xs uppercase tracking-wider text-harbor-text/60 mb-4">
            Access Granted
          </h3>
          <p className="font-sans text-sm text-harbor-text/60 leading-relaxed">
            You have access to advanced coordination intelligence. Reports are updated
            as structural patterns emerge. This channel is for observation and strategic
            positioning, not speculation.
          </p>
        </div>
      </Section>
    </>
  );
}

export default function DockRoom() {
  const { address, isConnected } = useAccount();
  
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-harbor-border">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <Link href="/">
            <h1 className="font-serif text-2xl text-harbor-text hover:text-harbor-text/80 transition-colors cursor-pointer">Harbor</h1>
          </Link>
          <div className="flex items-center gap-8">
            <nav className="flex gap-8">
              <Link href="/briefs" className="text-sm text-harbor-text/60 hover:text-harbor-text transition-colors">
                Dock Briefs
              </Link>
              <Link href="/ecosystem" className="text-sm text-harbor-text/60 hover:text-harbor-text transition-colors">
                Ecosystem Map
              </Link>
            </nav>
            <WalletConnect />
          </div>
        </div>
      </header>
      
      {/* Hero */}
      <Section className="pt-32 pb-16 max-w-7xl mx-auto px-8">
        <h2 className="font-serif text-5xl md:text-6xl text-harbor-text mb-6 tracking-tight">
          Dock Room
        </h2>
        <p className="font-sans text-lg text-harbor-text/60 max-w-2xl">
          Advanced coordination intelligence and structural analysis.
        </p>
      </Section>
      
      <Divider />
      
      {/* Content */}
      {!isConnected ? (
        <Section className="py-32 max-w-4xl mx-auto px-8 text-center">
          <div className="border border-harbor-border p-12">
            <p className="font-sans text-harbor-text/60 text-sm">
              Access restricted.
            </p>
          </div>
        </Section>
      ) : (
        <DockRoomContent address={address!} />
      )}
      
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
