import { getRepoData, calculateActivityScore } from "./github";

export interface ProjectData {
  id: string;
  name: string;
  githubOwner: string;
  githubRepo: string;
  socialMentions?: number;
  onChainActivity?: number;
}

export interface StructuralScore {
  projectId: string;
  projectName: string;
  consistencyScore: number;
  collaborationScore: number;
  growthScore: number;
  stabilityScore: number;
  overallScore: number;
  lastUpdated: string;
}

// In-memory store (replace with PostgreSQL in production)
class DataStore {
  private scores: Map<string, StructuralScore> = new Map();
  
  set(projectId: string, score: StructuralScore) {
    this.scores.set(projectId, score);
  }
  
  get(projectId: string): StructuralScore | undefined {
    return this.scores.get(projectId);
  }
  
  getAll(): StructuralScore[] {
    return Array.from(this.scores.values());
  }
}

export const dataStore = new DataStore();

/**
 * Calculate structural score for a project
 * Factors:
 * - Consistency: Regular commit patterns
 * - Collaboration: Active contributor engagement
 * - Growth: Acceleration in activity
 * - Stability: Low volatility in contribution patterns
 */
export async function calculateStructuralScore(project: ProjectData): Promise<StructuralScore> {
  const githubData = await getRepoData(project.githubOwner, project.githubRepo);
  const activityScore = calculateActivityScore(githubData);
  
  // Consistency Score (0-100)
  // Based on regular commit patterns
  const consistencyScore = githubData.commitCount7d > 0 ? 
    Math.min(100, githubData.commitCount7d * 10 + 20) : 20;
  
  // Collaboration Score (0-100)
  // Based on contributor diversity
  const collaborationScore = Math.min(100, githubData.contributorCount * 8 + 10);
  
  // Growth Score (0-100)
  // Based on recent activity level
  const growthScore = activityScore;
  
  // Stability Score (0-100)
  // Based on consistent presence (inverse of gaps)
  const stabilityScore = githubData.lastCommitDate ? 
    (Date.now() - new Date(githubData.lastCommitDate).getTime()) < 7 * 24 * 60 * 60 * 1000 ? 
      80 : 50 : 20;
  
  // Overall weighted score
  const overallScore = Math.round(
    consistencyScore * 0.25 +
    collaborationScore * 0.25 +
    growthScore * 0.3 +
    stabilityScore * 0.2
  );
  
  return {
    projectId: project.id,
    projectName: project.name,
    consistencyScore,
    collaborationScore,
    growthScore,
    stabilityScore,
    overallScore,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Aggregate data from multiple sources
 */
export async function aggregateProjectData(projects: ProjectData[]): Promise<StructuralScore[]> {
  const scores = await Promise.all(
    projects.map(async (project) => {
      try {
        const score = await calculateStructuralScore(project);
        dataStore.set(project.id, score);
        return score;
      } catch (error) {
        console.error(`Error aggregating data for ${project.name}:`, error);
        // Return minimal score on error
        return {
          projectId: project.id,
          projectName: project.name,
          consistencyScore: 0,
          collaborationScore: 0,
          growthScore: 0,
          stabilityScore: 0,
          overallScore: 0,
          lastUpdated: new Date().toISOString(),
        };
      }
    })
  );
  
  return scores.sort((a, b) => b.overallScore - a.overallScore);
}

/**
 * Scheduled job structure (prepare for cron)
 * In production, this would be called by a cron job or serverless function
 */
export async function runAggregationJob(projects: ProjectData[]): Promise<void> {
  console.log(`[Aggregator] Starting job at ${new Date().toISOString()}`);
  
  try {
    const scores = await aggregateProjectData(projects);
    console.log(`[Aggregator] Processed ${scores.length} projects`);
    console.log(`[Aggregator] Average score: ${
      scores.reduce((sum, s) => sum + s.overallScore, 0) / scores.length
    }`);
  } catch (error) {
    console.error("[Aggregator] Job failed:", error);
  }
  
  console.log(`[Aggregator] Job completed at ${new Date().toISOString()}`);
}

/**
 * Get ecosystem-wide metrics
 */
export interface EcosystemMetrics {
  growthVelocity: number;
  collaborationDensity: number;
  stabilityIndex: number;
}

export function calculateEcosystemMetrics(scores: StructuralScore[]): EcosystemMetrics {
  if (scores.length === 0) {
    return {
      growthVelocity: 0,
      collaborationDensity: 0,
      stabilityIndex: 0,
    };
  }
  
  const avgGrowth = scores.reduce((sum, s) => sum + s.growthScore, 0) / scores.length;
  const avgCollaboration = scores.reduce((sum, s) => sum + s.collaborationScore, 0) / scores.length;
  const avgStability = scores.reduce((sum, s) => sum + s.stabilityScore, 0) / scores.length;
  
  return {
    growthVelocity: Math.round(avgGrowth * 10) / 10,
    collaborationDensity: Math.round(avgCollaboration * 10) / 10,
    stabilityIndex: Math.round(avgStability * 10) / 10,
  };
}
