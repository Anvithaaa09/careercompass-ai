import type {
  CareerCompassStorage,
  RoadmapWeek,
  TaskCompletionMap,
} from '../types/career';

const STORAGE_KEY = 'careercompass_ai_workspace_v1';

const DEFAULT_STORAGE: CareerCompassStorage = {
  profile: null,
  recommendations: [],
  recommendationsMeta: null,
  selectedCareerId: null,
  plansByCareer: {},
  completedTasks: {},
};

export function loadWorkspaceState(): CareerCompassStorage {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORAGE;
    const parsed = JSON.parse(raw) as Partial<CareerCompassStorage>;
    return {
      profile: parsed.profile ?? null,
      recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
      recommendationsMeta: parsed.recommendationsMeta ?? null,
      selectedCareerId: parsed.selectedCareerId ?? null,
      plansByCareer: parsed.plansByCareer ?? {},
      completedTasks: parsed.completedTasks ?? {},
    };
  } catch {
    return DEFAULT_STORAGE;
  }
}

export function saveWorkspaceState(state: CareerCompassStorage): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearWorkspaceState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}

export function getTaskKey(
  careerId: string,
  weekNumber: number,
  kind: 'activity' | 'task'
): string {
  return `${careerId}:w${weekNumber}:${kind}`;
}

export interface ProgressMetrics {
  totalTasks: number;
  completedTasksCount: number;
  remainingTasksCount: number;
  percentage: number;
  totalMilestones: number;
  completedMilestones: number;
  estimatedHoursCompleted: number;
  totalPlannedHours: number;
  currentWeekNumber: number;
  phaseBreakdown: Array<{
    phaseIndex: number;
    label: string;
    weeksRange: string;
    completedTasks: number;
    totalTasks: number;
    percentage: number;
  }>;
}

export function computeProgressMetrics(
  careerId: string | null,
  roadmap: RoadmapWeek[],
  completedMap: TaskCompletionMap
): ProgressMetrics {
  if (!careerId || roadmap.length === 0) {
    return {
      totalTasks: 0,
      completedTasksCount: 0,
      remainingTasksCount: 0,
      percentage: 0,
      totalMilestones: 0,
      completedMilestones: 0,
      estimatedHoursCompleted: 0,
      totalPlannedHours: 0,
      currentWeekNumber: 1,
      phaseBreakdown: [],
    };
  }

  let totalTasks = 0;
  let completedTasksCount = 0;
  let completedMilestones = 0;
  let estimatedHoursCompleted = 0;
  let totalPlannedHours = 0;
  let firstIncompleteWeek: number | null = null;

  const phases = [
    { phaseIndex: 1, label: 'Foundations & Core Gaps', weeksRange: 'Weeks 1–4', completedTasks: 0, totalTasks: 0 },
    { phaseIndex: 2, label: 'Applied Systems & Integration', weeksRange: 'Weeks 5–8', completedTasks: 0, totalTasks: 0 },
    { phaseIndex: 3, label: 'Portfolio & Career Readiness', weeksRange: 'Weeks 9–12', completedTasks: 0, totalTasks: 0 },
  ];

  roadmap.forEach((week) => {
    const actDone = Boolean(completedMap[getTaskKey(careerId, week.weekNumber, 'activity')]);
    const taskDone = Boolean(completedMap[getTaskKey(careerId, week.weekNumber, 'task')]);

    totalTasks += 2;
    const weekCompletedCount = (actDone ? 1 : 0) + (taskDone ? 1 : 0);
    completedTasksCount += weekCompletedCount;

    if (actDone && taskDone) {
      completedMilestones += 1;
    } else if (firstIncompleteWeek === null) {
      firstIncompleteWeek = week.weekNumber;
    }

    const weekHours = week.estimatedHours || 8;
    totalPlannedHours += weekHours;
    estimatedHoursCompleted += Math.round((weekHours * weekCompletedCount) / 2);

    const phaseBucket =
      week.weekNumber <= 4 ? phases[0] : week.weekNumber <= 8 ? phases[1] : phases[2];
    phaseBucket.totalTasks += 2;
    phaseBucket.completedTasks += weekCompletedCount;
  });

  const percentage = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasksCount,
    remainingTasksCount: Math.max(0, totalTasks - completedTasksCount),
    percentage,
    totalMilestones: roadmap.length,
    completedMilestones,
    estimatedHoursCompleted,
    totalPlannedHours,
    currentWeekNumber: firstIncompleteWeek ?? roadmap.length,
    phaseBreakdown: phases.map((p) => ({
      ...p,
      percentage: p.totalTasks > 0 ? Math.round((p.completedTasks / p.totalTasks) * 100) : 0,
    })),
  };
}
