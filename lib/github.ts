export interface GitHubRepoData {
  owner: string;
  repo: string;
  lastCommitDate: string | null;
  commitCount7d: number;
  contributorCount: number;
}

export interface BuilderActivity {
  projectName: string;
  activityScore: number;
  lastUpdate: string;
  momentum: "up" | "down" | "stable";
  repoUrl: string;
}

const GITHUB_API = "https://api.github.com";

async function fetchGitHub(endpoint: string): Promise<any> {
  const token = process.env.GITHUB_TOKEN;
  
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };
  
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  
  const response = await fetch(`${GITHUB_API}${endpoint}`, {
    headers,
    next: { revalidate: 300 }, // Cache for 5 minutes
  });
  
  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }
  
  return response.json();
}

export async function getRepoData(owner: string, repo: string): Promise<GitHubRepoData> {
  try {
    // Get last commit
    const commits = await fetchGitHub(`/repos/${owner}/${repo}/commits?per_page=1`);
    const lastCommitDate = commits[0]?.commit?.author?.date || null;
    
    // Get commits from last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentCommits = await fetchGitHub(
      `/repos/${owner}/${repo}/commits?since=${sevenDaysAgo.toISOString()}&per_page=100`
    );
    
    // Get contributors
    const contributors = await fetchGitHub(`/repos/${owner}/${repo}/contributors?per_page=100`);
    
    return {
      owner,
      repo,
      lastCommitDate,
      commitCount7d: recentCommits.length,
      contributorCount: contributors.length,
    };
  } catch (error) {
    console.error(`Error fetching GitHub data for ${owner}/${repo}:`, error);
    return {
      owner,
      repo,
      lastCommitDate: null,
      commitCount7d: 0,
      contributorCount: 0,
    };
  }
}

export function calculateActivityScore(data: GitHubRepoData): number {
  const { commitCount7d, contributorCount, lastCommitDate } = data;
  
  // Calculate recency score (0-40 points)
  let recencyScore = 0;
  if (lastCommitDate) {
    const daysSinceLastCommit = Math.floor(
      (Date.now() - new Date(lastCommitDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    
    if (daysSinceLastCommit === 0) recencyScore = 40;
    else if (daysSinceLastCommit <= 1) recencyScore = 35;
    else if (daysSinceLastCommit <= 3) recencyScore = 30;
    else if (daysSinceLastCommit <= 7) recencyScore = 20;
    else if (daysSinceLastCommit <= 14) recencyScore = 10;
    else recencyScore = 5;
  }
  
  // Commit frequency score (0-40 points)
  const commitScore = Math.min(40, commitCount7d * 4);
  
  // Contributor score (0-20 points)
  const contributorScore = Math.min(20, contributorCount * 2);
  
  return Math.round(recencyScore + commitScore + contributorScore);
}

export function calculateMomentum(
  currentCommits: number,
  previousCommits: number
): "up" | "down" | "stable" {
  if (currentCommits > previousCommits * 1.2) return "up";
  if (currentCommits < previousCommits * 0.8) return "down";
  return "stable";
}

export async function getBuilderActivity(repos: Array<{ owner: string; repo: string }>): Promise<BuilderActivity[]> {
  const activities = await Promise.all(
    repos.map(async ({ owner, repo }) => {
      const data = await getRepoData(owner, repo);
      const activityScore = calculateActivityScore(data);
      
      // For momentum, we'd need historical data
      // For now, we'll calculate based on activity level
      let momentum: "up" | "down" | "stable" = "stable";
      if (activityScore > 70) momentum = "up";
      else if (activityScore < 30) momentum = "down";
      
      return {
        projectName: repo,
        activityScore,
        lastUpdate: data.lastCommitDate || "No recent activity",
        momentum,
        repoUrl: `https://github.com/${owner}/${repo}`,
      };
    })
  );
  
  return activities.sort((a, b) => b.activityScore - a.activityScore);
}
