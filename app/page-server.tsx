import { Button } from "@/components/Button";
import { Section, SectionTitle } from "@/components/Section";
import { Divider } from "@/components/Divider";
import { MetricCard } from "@/components/MetricCard";
import { ActivityTable } from "@/components/ActivityTable";
import { EcosystemMap } from "@/components/EcosystemMap";
import { BriefsList } from "@/components/BriefsList";
import { MOCK_BRIEFS } from "@/lib/mock-data";
import Link from "next/link";

async function getPulseData() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/pulse`, {
      next: { revalidate: 300 }, // Revalidate every 5 minutes
    });
    
    if (!response.ok) {
      throw new Error("Failed to fetch pulse data");
    }
    
    return await response.json();
  } catch (error) {
    console.error("Error fetching pulse data:", error);
    // Return fallback data
    return {
      builderActivity: [
        {
          projectName: "OpenClaw",
          activityScore: 85,
          lastUpdate: "Feb 24, 2024",
          momentum: "up" as const,
          repoUrl: "#",
        },
        {
          projectName: "Protocol Core",
          activityScore: 72,
          lastUpdate: "Feb 23, 2024",
          momentum: "stable" as const,
          repoUrl: "#",
        },
        {
          projectName: "Mesh Network",
          activityScore: 68,
          lastUpdate: "Feb 22, 2024",
          momentum: "up" as const,
          repoUrl: "#",
        },
      ],
      ecosystemMetrics: {
        growthVelocity: 73.2,
        collaborationDensity: 64.8,
        stabilityIndex: 81.5,
      },
    };
  }
}

export default async function Home() {
  const pulseData = await getPulseData();
  
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section className="pt-32 pb-24 max-w-7xl mx-auto px-8">
        <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl text-harbor-text mb-8 tracking-tight">
          Harbor
        </h1>
        <p className="font-sans text-xl md:text-2xl text-harbor-text/80 mb-4 max-w-3xl">
          A coordination desk growing alongside OpenClaw.
        </p>
        <div className="space-y-2 text-harbor-text/60 font-sans text-lg mb-12">
          <p>We observe.</p>
          <p>We map.</p>
          <p>We connect.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button variant="outline">View Briefs</Button>
          <Button variant="outline">Ecosystem Map</Button>
        </div>
      </Section>
      
      <Divider />
      
      {/* Live Ecosystem Pulse */}
      <Section className="max-w-7xl mx-auto px-8">
        <SectionTitle>Live Ecosystem Pulse</SectionTitle>
        
        {/* Builder Activity Index */}
        <div className="mb-12">
          <h3 className="font-sans text-sm text-harbor-text/60 mb-6 uppercase tracking-wider">
            Builder Activity Index
          </h3>
          <ActivityTable data={pulseData.builderActivity} />
        </div>
        
        {/* Ecosystem Metrics */}
        <div className="mb-8">
          <h3 className="font-sans text-sm text-harbor-text/60 mb-6 uppercase tracking-wider">
            Ecosystem Metrics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard
              label="Growth Velocity"
              value={pulseData.ecosystemMetrics.growthVelocity}
            />
            <MetricCard
              label="Collaboration Density"
              value={pulseData.ecosystemMetrics.collaborationDensity}
            />
            <MetricCard
              label="Structural Stability Index"
              value={pulseData.ecosystemMetrics.stabilityIndex}
            />
          </div>
        </div>
      </Section>
      
      <Divider />
      
      {/* Dock Briefs Section */}
      <Section className="max-w-7xl mx-auto px-8">
        <SectionTitle>Dock Briefs</SectionTitle>
        <BriefsList briefs={MOCK_BRIEFS} />
      </Section>
      
      <Divider />
      
      {/* Interactive Ecosystem Map */}
      <Section className="max-w-7xl mx-auto px-8">
        <SectionTitle>Ecosystem Map</SectionTitle>
        <EcosystemMap />
      </Section>
      
      <Divider />
      
      {/* Philosophy Section */}
      <Section className="py-32 max-w-4xl mx-auto px-8 text-center">
        <div className="space-y-6 font-sans text-lg md:text-xl text-harbor-text/80 leading-relaxed">
          <p>Harbor is not noise.</p>
          <p>Harbor is not momentum chasing.</p>
          <p>Harbor is structural awareness.</p>
          <div className="pt-8">
            <p className="text-harbor-text/60">
              We document, connect, and stabilize emerging systems.
            </p>
          </div>
        </div>
      </Section>
      
      <Divider />
      
      {/* Dock Room Access */}
      <Section className="py-20 max-w-7xl mx-auto px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="font-sans text-sm text-harbor-text/60 mb-8 uppercase tracking-wider">
            Advanced Access
          </p>
          <Link href="/dock-room">
            <Button variant="outline">Enter Dock Room</Button>
          </Link>
        </div>
      </Section>
      
      {/* Footer */}
      <footer className="border-t border-harbor-border py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-xs text-harbor-text/40 uppercase tracking-wider">
              Harbor © {new Date().getFullYear()}
            </p>
            <p className="font-mono text-xs text-harbor-text/40">
              A coordination desk
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
