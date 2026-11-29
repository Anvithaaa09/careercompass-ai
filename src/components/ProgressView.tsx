import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Circle, Compass, RotateCcw } from 'lucide-react';
import type {
  CareerRecommendation,
  RoadmapWeek,
  TaskCompletionMap,
} from '../types/career';
import { computeProgressMetrics, getTaskKey } from '../lib/storage';
import { AnimatedNumber } from './AnimatedNumber';

interface ProgressViewProps {
  selectedCareer: CareerRecommendation | null;
  roadmap: RoadmapWeek[];
  completedTasks: TaskCompletionMap;
  onToggleTask: (careerId: string, weekNumber: number, kind: 'activity' | 'task') => void;
  onResetCareerProgress: (careerId: string) => void;
  onGoToExplorer: () => void;
}

const PHASE_BAR_COLORS: Record<number, string> = {
  1: 'bg-[#2D5D53]',
  2: 'bg-[#D4A359]',
  3: 'bg-[#C66B4F]',
};

export function ProgressView({
  selectedCareer,
  roadmap,
  completedTasks,
  onToggleTask,
  onResetCareerProgress,
  onGoToExplorer,
}: ProgressViewProps) {
  const reduceMotion = useReducedMotion();

  if (!selectedCareer || roadmap.length === 0) {
    return (
      <div className="bg-[#FAF7F0] border border-[#19352F]/14 rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto my-8">
        <Compass className="w-8 h-8 text-[#C66B4F] mx-auto mb-4" />
        <h1 className="font-serif text-3xl text-[#19352F] mb-3">No active roadmap yet</h1>
        <p className="text-sm sm:text-base text-[#292C29]/75 mb-7">
          Select a career path in Career Explorer to start tracking weekly milestones and task
          completion.
        </p>
        <button
          type="button"
          onClick={onGoToExplorer}
          className="px-6 py-3 rounded-lg bg-[#19352F] text-[#F3EFE5] text-sm font-medium hover:bg-[#2D5D53] transition-colors cursor-pointer"
        >
          Open Career Explorer
        </button>
      </div>
    );
  }

  const metrics = computeProgressMetrics(selectedCareer.id, roadmap, completedTasks);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (metrics.percentage / 100) * circumference;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-10"
    >
      {/* Header */}
      <header className="pb-7 border-b border-[#19352F]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-2">
            My Progress
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] leading-tight">
            {selectedCareer.title} Milestones
          </h1>
          <p className="text-sm text-[#292C29]/75 mt-2">
            Every checked activity or practical task updates your completion gauge and phase
            readiness immediately.
          </p>
        </div>

        {metrics.completedTasksCount > 0 && (
          <button
            type="button"
            onClick={() => onResetCareerProgress(selectedCareer.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#19352F]/20 text-xs font-medium text-[#292C29]/75 hover:text-[#873F4B] hover:border-[#873F4B]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        )}
      </header>

      {/* Top Visualization Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Radial Progress Gauge */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#19352F] via-[#21473F] to-[#2D5D53] text-[#F3EFE5] rounded-2xl p-7 flex items-center gap-6 relative overflow-hidden">
          <div className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-[#C66B4F]/20 blur-2xl" />
          <div className="relative w-32 h-32 shrink-0 flex items-center justify-center z-10">
            <svg className="w-32 h-32 -rotate-90" viewBox="0 0 132 132">
              <defs>
                <linearGradient id="progressArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4A359" />
                  <stop offset="100%" stopColor="#C66B4F" />
                </linearGradient>
              </defs>
              <circle
                cx="66"
                cy="66"
                r={radius}
                stroke="#F3EFE5"
                strokeOpacity="0.16"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="66"
                cy="66"
                r={radius}
                stroke="url(#progressArcGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                initial={false}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-serif text-3xl text-[#F3EFE5]">
                <AnimatedNumber value={metrics.percentage} suffix="%" />
              </span>
            </div>
          </div>

          <div className="min-w-0 relative z-10">
            <div className="text-xs uppercase tracking-[0.12em] text-[#D4A359] mb-1">
              Overall Completion
            </div>
            <div className="font-serif text-2xl text-[#F3EFE5] mb-2 tabular-nums">
              <AnimatedNumber value={metrics.completedMilestones} /> of {metrics.totalMilestones}{' '}
              Weeks
            </div>
            <p className="text-xs leading-relaxed text-[#DCE2D4]">
              <span className="tabular-nums">{metrics.remainingTasksCount}</span> remaining task
              {metrics.remainingTasksCount === 1 ? '' : 's'} across your 12-week plan.
            </p>
          </div>
        </div>

        {/* Phase Breakdown Bars */}
        <div className="lg:col-span-7 bg-[#FAF7F0] border border-[#19352F]/14 rounded-2xl p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-2xl text-[#19352F]">Phase Completion</h2>
            <span className="text-xs text-[#292C29]/65 tabular-nums">
              {metrics.estimatedHoursCompleted} / {metrics.totalPlannedHours} planned hrs
            </span>
          </div>

          <div className="space-y-5">
            {metrics.phaseBreakdown.map((phase) => (
              <div key={phase.phaseIndex}>
                <div className="flex items-baseline justify-between text-sm mb-2">
                  <div>
                    <span className="font-medium text-[#19352F]">
                      Phase {phase.phaseIndex} · {phase.label}
                    </span>
                    <span className="text-xs text-[#292C29]/55 ml-2">{phase.weeksRange}</span>
                  </div>
                  <span className="text-xs font-medium text-[#19352F] tabular-nums">
                    {phase.completedTasks}/{phase.totalTasks} tasks ({phase.percentage}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#19352F]/10 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${PHASE_BAR_COLORS[phase.phaseIndex] || 'bg-[#19352F]'}`}
                    initial={false}
                    animate={{ width: `${phase.percentage}%` }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12-Week Visual Milestone Strip */}
      <section className="bg-[#FAF7F0] border border-[#19352F]/14 rounded-2xl p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-serif text-2xl text-[#19352F]">12-Week Milestone Grid</h2>
          <span className="text-xs text-[#292C29]/65">
            Click any task below to update milestones directly
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-7">
          {roadmap.map((week, idx) => {
            const a = Boolean(
              completedTasks[getTaskKey(selectedCareer.id, week.weekNumber, 'activity')]
            );
            const t = Boolean(
              completedTasks[getTaskKey(selectedCareer.id, week.weekNumber, 'task')]
            );
            const count = (a ? 1 : 0) + (t ? 1 : 0);
            return (
              <motion.div
                key={week.weekNumber}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, delay: idx * 0.02 }}
                className={`p-3.5 rounded-xl border transition-colors ${
                  count === 2
                    ? 'bg-[#2D5D53] text-[#F3EFE5] border-[#2D5D53]'
                    : count === 1
                    ? 'bg-[#D4A359]/20 text-[#19352F] border-[#D4A359]'
                    : 'bg-[#F3EFE5] text-[#292C29] border-[#19352F]/14'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-medium tabular-nums mb-1">
                  <span>Week {String(week.weekNumber).padStart(2, '0')}</span>
                  <span>{count}/2</span>
                </div>
                <div className="text-[11px] opacity-80 truncate">{week.topic}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Full Interactive Task Ledger */}
        <div className="divide-y divide-[#19352F]/10 border-t border-[#19352F]/12">
          {roadmap.map((week) => {
            const actDone = Boolean(
              completedTasks[getTaskKey(selectedCareer.id, week.weekNumber, 'activity')]
            );
            const taskDone = Boolean(
              completedTasks[getTaskKey(selectedCareer.id, week.weekNumber, 'task')]
            );

            return (
              <div
                key={week.weekNumber}
                className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="lg:w-[300px] shrink-0">
                  <div className="text-xs font-medium text-[#C66B4F] tabular-nums">
                    Week {String(week.weekNumber).padStart(2, '0')} · {week.estimatedHours} hrs
                  </div>
                  <div className="font-serif text-xl text-[#19352F]">{week.topic}</div>
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                    onClick={() =>
                      onToggleTask(selectedCareer.id, week.weekNumber, 'activity')
                    }
                    className={`text-left px-3.5 py-2.5 rounded-lg border text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                      actDone
                        ? 'bg-[#DCE2D4]/65 border-[#2D5D53]/30 text-[#292C29]/60'
                        : 'bg-[#F3EFE5]/80 border-[#19352F]/14 hover:border-[#2D5D53]/45 text-[#292C29]'
                    }`}
                  >
                    {actDone ? (
                      <CheckCircle2 className="w-4 h-4 text-[#2D5D53] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#19352F]/40 shrink-0 mt-0.5" />
                    )}
                    <span className={actDone ? 'line-through' : ''}>
                      <strong className="font-medium text-[#2D5D53]">Activity:</strong>{' '}
                      {week.recommendedActivity}
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                    onClick={() =>
                      onToggleTask(selectedCareer.id, week.weekNumber, 'task')
                    }
                    className={`text-left px-3.5 py-2.5 rounded-lg border text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                      taskDone
                        ? 'bg-[#DCE2D4]/65 border-[#2D5D53]/30 text-[#292C29]/60'
                        : 'bg-[#F3EFE5]/80 border-[#19352F]/14 hover:border-[#C66B4F]/50 text-[#292C29]'
                    }`}
                  >
                    {taskDone ? (
                      <CheckCircle2 className="w-4 h-4 text-[#2D5D53] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#19352F]/40 shrink-0 mt-0.5" />
                    )}
                    <span className={taskDone ? 'line-through' : ''}>
                      <strong className="font-medium text-[#C66B4F]">Task:</strong>{' '}
                      {week.practicalTask}
                    </span>
                  </motion.button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
