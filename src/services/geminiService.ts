export interface RoadmapPhase {
  name: string;
  duration: string;
  goals: string[];
  actions: string[];
  resources: string[];
}

export interface RoadmapReference {
  title: string;
  url: string;
}

export interface RoadmapResponse {
  title: string;
  summary: string;
  requiredSkills: string[];
  phases: RoadmapPhase[];
  keyChallenges: string[];
  successMetrics: string[];
  referenceLinks: RoadmapReference[];
}

export interface RoadmapRequest {
  currentRole: string;
  targetRole: string;
  skills: string;
  experienceLevel: string;
  timeframe: string;
}

export async function generateRoadmap(params: RoadmapRequest): Promise<RoadmapResponse> {
  const response = await fetch("/api/generate-roadmap", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to generate roadmap");
  }

  return response.json();
}
