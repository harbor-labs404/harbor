import { ProjectData } from "./aggregator";

/**
 * Mock project data for demonstration
 * In production, this would come from a database
 */
export const MOCK_PROJECTS: ProjectData[] = [
  {
    id: "next-js",
    name: "Next.js",
    githubOwner: "vercel",
    githubRepo: "next.js",
  },
  {
    id: "react",
    name: "React",
    githubOwner: "facebook",
    githubRepo: "react",
  },
  {
    id: "vscode",
    name: "VSCode",
    githubOwner: "microsoft",
    githubRepo: "vscode",
  },
  {
    id: "node",
    name: "Node.js",
    githubOwner: "nodejs",
    githubRepo: "node",
  },
  {
    id: "rust",
    name: "Rust",
    githubOwner: "rust-lang",
    githubRepo: "rust",
  },
];

export interface DockBrief {
  id: string;
  number: number;
  title: string;
  date: string;
  summary: string;
}

export const MOCK_BRIEFS: DockBrief[] = [
  {
    id: "brief-01",
    number: 1,
    title: "Structural Dependencies in Distributed Systems",
    date: "2026-02-15",
    summary: "An analysis of dependency graphs across protocol implementations. Examining resilience patterns and potential fragmentation vectors.",
  },
  {
    id: "brief-02",
    number: 2,
    title: "Coordination Mechanisms at Scale",
    date: "2026-02-08",
    summary: "How emerging protocols coordinate without central authority. Pattern recognition across governance models and decision architectures.",
  },
  {
    id: "brief-03",
    number: 3,
    title: "Growth Vectors and Stability Thresholds",
    date: "2026-02-01",
    summary: "Measuring ecosystem velocity against structural integrity. When does rapid expansion threaten long-term coherence?",
  },
  {
    id: "brief-04",
    number: 4,
    title: "Builder Network Topology",
    date: "2026-01-25",
    summary: "Mapping collaboration patterns between core contributors. Identifying critical connection points and potential isolation risks.",
  },
  {
    id: "brief-05",
    number: 5,
    title: "Information Flow and Decision Latency",
    date: "2026-01-18",
    summary: "How quickly do insights propagate through the ecosystem? Analyzing feedback loops and coordination delays.",
  },
];
