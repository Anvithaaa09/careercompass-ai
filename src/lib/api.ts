import type {
  CareerRecommendation,
  RoadmapWeek,
  SkillGapAnalysis,
  SourceMetadata,
  StudentProfile,
} from '../types/career';

export interface RecommendResponse {
  recommendations: CareerRecommendation[];
  meta: SourceMetadata;
}

export interface RoadmapResponse {
  skillGap: SkillGapAnalysis;
  roadmap: RoadmapWeek[];
  meta: SourceMetadata;
}

export async function fetchCareerRecommendations(
  profile: StudentProfile
): Promise<RecommendResponse> {
  const response = await fetch('/api/career/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(
      (errBody as { error?: string }).error || 'Unable to generate career recommendations.'
    );
  }

  const data = (await response.json()) as {
    source: 'gemini' | 'fallback';
    notice?: string;
    generatedAt: string;
    recommendations: CareerRecommendation[];
  };

  return {
    recommendations: data.recommendations,
    meta: {
      source: data.source,
      notice: data.notice,
      generatedAt: data.generatedAt,
    },
  };
}

export async function fetchCareerRoadmap(
  profile: StudentProfile,
  career: CareerRecommendation
): Promise<RoadmapResponse> {
  const response = await fetch('/api/career/roadmap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile, career }),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(
      (errBody as { error?: string }).error || 'Unable to generate skill gap and roadmap.'
    );
  }

  const data = (await response.json()) as {
    source: 'gemini' | 'fallback';
    notice?: string;
    generatedAt: string;
    skillGap: SkillGapAnalysis;
    roadmap: RoadmapWeek[];
  };

  return {
    skillGap: data.skillGap,
    roadmap: data.roadmap,
    meta: {
      source: data.source,
      notice: data.notice,
      generatedAt: data.generatedAt,
    },
  };
}
