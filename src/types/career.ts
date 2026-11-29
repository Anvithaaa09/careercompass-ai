export interface StudentProfile {
  name: string;
  education: string;
  yearOfStudy: string;
  skills: string[];
  interests: string[];
  targetRole: string;
  hoursPerWeek: number;
  updatedAt: string;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  tagline: string;
  description: string;
  matchReason: string;
  essentialSkills: string[];
  growthOutlook: string;
  typicalRoles: string[];
  alignmentLevel: 'Strong Fit' | 'Aligned' | 'Growth Path';
}

export interface PossessedSkill {
  skill: string;
  note: string;
}

export interface ImprovementSkill {
  skill: string;
  currentLevel: string;
  targetLevel: string;
  note: string;
}

export interface MissingSkill {
  skill: string;
  priority: 'Core' | 'Recommended';
  note: string;
}

export interface SkillGapAnalysis {
  summary: string;
  possessed: PossessedSkill[];
  needsImprovement: ImprovementSkill[];
  missing: MissingSkill[];
}

export interface RoadmapWeek {
  weekNumber: number;
  phase: string;
  topic: string;
  estimatedHours: number;
  recommendedActivity: string;
  practicalTask: string;
  expectedOutcome: string;
  targetSkills: string[];
}

export type GenerationSource = 'gemini' | 'fallback';

export interface SourceMetadata {
  source: GenerationSource;
  notice?: string;
  generatedAt: string;
}

// Keys are `${careerId}:week-${weekNumber}:activity` or `${careerId}:week-${weekNumber}:task`
export type TaskCompletionMap = Record<string, boolean>;

export type AppView = 'landing' | 'onboarding' | 'workspace';
export type WorkspaceTab = 'dashboard' | 'explorer' | 'roadmap' | 'progress';

export interface CareerPlanCache {
  skillGap: SkillGapAnalysis;
  roadmap: RoadmapWeek[];
  meta: SourceMetadata;
}

export interface CareerCompassStorage {
  profile: StudentProfile | null;
  recommendations: CareerRecommendation[];
  recommendationsMeta: SourceMetadata | null;
  selectedCareerId: string | null;
  plansByCareer: Record<string, CareerPlanCache>;
  completedTasks: TaskCompletionMap;
}
