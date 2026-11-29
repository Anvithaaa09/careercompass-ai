import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Circle,
  Compass,
  Info,
  PlusCircle,
} from 'lucide-react';
import type {
  CareerRecommendation,
  RoadmapWeek,
  SkillGapAnalysis,
  SourceMetadata,
  TaskCompletionMap,
} from '../types/career';
import { computeProgressMetrics, getTaskKey } from '../lib/storage';
import { AnalysisLoadingState } from './AnalysisLoadingState';

interface RoadmapViewProps {
  selectedCareer: CareerRecommendation | null;
  skillGap: SkillGapAnalysis | null;
  roadmap: RoadmapWeek[];
  planMeta: SourceMetadata | null;
  completedTasks: TaskCompletionMap;
  isLoading: boolean;
  error: string | null;
  onToggleTask: (careerId: string, weekNumber: number, kind: 'activity' | 'task') => void;
  onGoToExplorer: () => void;
  onRetryPlan: () => void;
}

type RoadmapFilter = 'all' | 'phase1' | 'phase2' | 'phase3' | 'incomplete';

function getPhaseAccent(weekNumber: number): string {
  if (weekNumber <= 4) return '#2D5D53';
  if (weekNumber <= 8) return '#9E7332';
  return '#C66B4F';
}

export function RoadmapView({
  selectedCareer,
  skillGap,
  roadmap,
  planMeta,
  completedTasks,
  isLoading,
  error,
  onToggleTask,
  onGoToExplorer,
  onRetryPlan,
}: RoadmapViewProps) {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<RoadmapFilter>('all');
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1);

  if (!selectedCareer) {
    return (
      <div className="bg-[#FAF7F0] border border-[#19352F]/14 rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto my-8">
        <Compass className="w-8 h-8 text-[#C66B4F] mx-auto mb-4" />
        <h1 className="font-serif text-3xl text-[#19352F] mb-3">
          Choose a career path first
        </h1>
        <p className="text-sm sm:text-base text-[#292C29]/75 mb-7">
          Select one of your matched careers in Career Explorer to view your personalized skill
          gap analysis and 12-week learning roadmap.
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

  if (isLoading) {
    return (
      <AnalysisLoadingState
        title={`Building your ${selectedCareer.title} roadmap`}
        stages={[
          'Comparing your existing skills against role requirements...',
          'Categorizing strengths, improvement areas, and core skill gaps...',
          'Sequencing 12 weekly milestones around your study hours...',
        ]}
      />
    );
  }

  if (error) {
    return (
      <div className="bg-[#FAF7F0] border border-[#873F4B]/30 rounded-2xl p-8 max-w-xl mx-auto my-8">
        <div className="flex items-start gap-3 text-[#873F4B] mb-4">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-serif text-2xl text-[#19352F]">Unable to load roadmap</h2>
            <p className="text-sm text-[#292C29]/80 mt-1">{error}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRetryPlan}
          className="px-5 py-2.5 rounded-lg bg-[#19352F] text-[#F3EFE5] text-sm font-medium hover:bg-[#2D5D53] transition-colors cursor-pointer"
        >
          Try Again
        </button>
      </div>
    );
  }

  const metrics = computeProgressMetrics(selectedCareer.id, roadmap, completedTasks);
  const totalSkills = skillGap
    ? skillGap.possessed.length + skillGap.needsImprovement.length + skillGap.missing.length
    : 0;

  const filteredWeeks = roadmap.filter((week) => {
    if (filter === 'phase1') return week.weekNumber <= 4;
    if (filter === 'phase2') return week.weekNumber >= 5 && week.weekNumber <= 8;
    if (filter === 'phase3') return week.weekNumber >= 9;
    if (filter === 'incomplete') {
      const a = completedTasks[getTaskKey(selectedCareer.id, week.weekNumber, 'activity')];
      const t = completedTasks[getTaskKey(selectedCareer.id, week.weekNumber, 'task')];
      return !(a && t);
    }
    return true;
  });

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-12"
    >
      {/* Header */}
      <header className="pb-7 border-b border-[#19352F]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-2">
            Skill Gap & 12-Week Roadmap
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] leading-tight">
            {selectedCareer.title}
          </h1>
          <p className="text-sm text-[#292C29]/75 mt-2">
            {metrics.completedMilestones} of {metrics.totalMilestones} weekly milestones completed ·{' '}
            <span className="tabular-nums font-medium text-[#2D5D53]">
              {metrics.percentage}% overall progress
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToExplorer}
          className="px-4 py-2.5 rounded-lg border border-[#2D5D53]/30 bg-[#FAF7F0] text-sm font-medium text-[#19352F] hover:bg-[#DCE2D4]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          Switch Career Path
        </button>
      </header>

      {/* Source Attribution */}
      {planMeta && (
        <div
          className={`rounded-xl px-5 py-3.5 border text-sm flex items-start gap-3 ${
            planMeta.source === 'gemini'
              ? 'bg-[#DCE2D4]/40 border-[#2D5D53]/22 text-[#19352F]'
              : 'bg-[#EAE4D5]/80 border-[#D4A359]/50 text-[#292C29]'
          }`}
        >
          <Info className="w-4 h-4 text-[#C66B4F] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            {planMeta.source === 'gemini' ? (
              <span>
                Skill gap audit and 12-week curriculum tailored via live <strong>Gemini AI</strong>.
              </span>
            ) : (
              <span>
                <strong>Curated Career-Skill Mapping Engine:</strong>{' '}
                {planMeta.notice ||
                  'Gemini API is unavailable. Skill gaps and weekly milestones were calculated from your actual profile inputs.'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Section 1: Skill Gap Analysis */}
      {skillGap && (
        <section aria-labelledby="skill-gap-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 id="skill-gap-heading" className="font-serif text-3xl text-[#19352F]">
                Skill Gap Analysis
              </h2>
              <p className="text-sm sm:text-base text-[#292C29]/75 mt-1.5 max-w-2xl">
                {skillGap.summary}
              </p>
            </div>
            {totalSkills > 0 && (
              <div className="text-xs text-[#292C29]/70 tabular-nums shrink-0">
                {skillGap.possessed.length} Possessed · {skillGap.needsImprovement.length}{' '}
                Improving · {skillGap.missing.length} Missing
              </div>
            )}
          </div>

          {/* Visual Breakdown Bar */}
          {totalSkills > 0 && (
            <div className="bg-[#FAF7F0] border border-[#19352F]/12 rounded-xl p-5">
              <div className="w-full h-3 rounded-full overflow-hidden flex bg-[#EAE4D5] mb-4">
                <motion.div
                  className="bg-[#2D5D53]"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(skillGap.possessed.length / totalSkills) * 100}%`,
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  className="bg-[#D4A359]"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(skillGap.needsImprovement.length / totalSkills) * 100}%`,
                  }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  className="bg-[#C66B4F]"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(skillGap.missing.length / totalSkills) * 100}%`,
                  }}
                  transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
                <div className="flex items-center gap-2 text-[#2D5D53]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Already Possessed ({skillGap.possessed.length})</span>
                </div>
                <div className="flex items-center gap-2 text-[#9E7332]">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>Requires Improvement ({skillGap.needsImprovement.length})</span>
                </div>
                <div className="flex items-center gap-2 text-[#C66B4F]">
                  <PlusCircle className="w-4 h-4" />
                  <span>Missing Skills ({skillGap.missing.length})</span>
                </div>
              </div>
            </div>
          )}

          {/* 3-Column Editorial Skill Gap Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Possessed */}
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              className="bg-gradient-to-b from-[#FAF7F0] to-[#DCE2D4]/40 border border-[#2D5D53]/25 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#2D5D53]/15">
                <div className="flex items-center gap-2 text-[#2D5D53] font-medium text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Already Possessed</span>
                </div>
                <span className="text-xs font-medium text-[#2D5D53] tabular-nums">
                  {skillGap.possessed.length}
                </span>
              </div>
              {skillGap.possessed.length === 0 ? (
                <p className="text-sm text-[#292C29]/65">
                  You are starting fresh in this track—Weeks 1–4 will establish your core
                  toolkit.
                </p>
              ) : (
                <ul className="space-y-4">
                  {skillGap.possessed.map((item) => (
                    <li key={item.skill}>
                      <div className="text-sm font-semibold text-[#19352F]">{item.skill}</div>
                      <p className="text-xs leading-relaxed text-[#292C29]/75 mt-1">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>

            {/* Needs Improvement */}
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              className="bg-gradient-to-b from-[#FAF7F0] to-[#D4A359]/10 border border-[#D4A359]/45 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#D4A359]/25">
                <div className="flex items-center gap-2 text-[#9E7332] font-medium text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>Requires Improvement</span>
                </div>
                <span className="text-xs font-medium text-[#9E7332] tabular-nums">
                  {skillGap.needsImprovement.length}
                </span>
              </div>
              {skillGap.needsImprovement.length === 0 ? (
                <p className="text-sm text-[#292C29]/65">
                  No partial-overlap gaps identified—your focus goes straight to core missing
                  skills.
                </p>
              ) : (
                <ul className="space-y-4">
                  {skillGap.needsImprovement.map((item) => (
                    <li key={item.skill}>
                      <div className="text-sm font-semibold text-[#19352F]">{item.skill}</div>
                      <div className="text-[11px] font-medium text-[#9E7332] mt-0.5">
                        {item.currentLevel} → {item.targetLevel}
                      </div>
                      <p className="text-xs leading-relaxed text-[#292C29]/75 mt-1">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>

            {/* Missing */}
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              className="bg-gradient-to-b from-[#FAF7F0] to-[#C66B4F]/10 border border-[#C66B4F]/35 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#C66B4F]/20">
                <div className="flex items-center gap-2 text-[#C66B4F] font-medium text-sm">
                  <PlusCircle className="w-4 h-4" />
                  <span>Missing Skills</span>
                </div>
                <span className="text-xs font-medium text-[#C66B4F] tabular-nums">
                  {skillGap.missing.length}
                </span>
              </div>
              {skillGap.missing.length === 0 ? (
                <p className="text-sm text-[#292C29]/65">
                  You already cover the baseline checklist—your roadmap focuses on system mastery
                  and portfolio execution.
                </p>
              ) : (
                <ul className="space-y-4">
                  {skillGap.missing.map((item) => (
                    <li key={item.skill}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#19352F]">
                          {item.skill}
                        </span>
                        <span className="text-[11px] font-medium text-[#873F4B]">
                          {item.priority}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#292C29]/75 mt-1">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Section 2: 12-Week Learning Roadmap */}
      <section aria-labelledby="roadmap-heading" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 id="roadmap-heading" className="font-serif text-3xl text-[#19352F]">
              12-Week Personalised Roadmap
            </h2>
            <p className="text-sm text-[#292C29]/75 mt-1">
              Check off each week’s activity and practical task as you complete them. Progress
              saves automatically.
            </p>
          </div>

          {/* Segmented Phase Filter */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE4D5] rounded-lg border border-[#19352F]/12 self-start lg:self-auto">
            {(
              [
                { id: 'all', label: 'All 12 Weeks' },
                { id: 'phase1', label: 'Phase 1 (W1–4)' },
                { id: 'phase2', label: 'Phase 2 (W5–8)' },
                { id: 'phase3', label: 'Phase 3 (W9–12)' },
                { id: 'incomplete', label: 'Remaining' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#19352F] text-[#F3EFE5]'
                    : 'text-[#292C29]/70 hover:text-[#19352F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Weeks List */}
        {filteredWeeks.length === 0 ? (
          <div className="bg-[#FAF7F0] border border-[#19352F]/12 rounded-2xl p-8 text-center">
            <p className="font-serif text-2xl text-[#19352F] mb-2">
              All roadmap tasks are complete.
            </p>
            <p className="text-sm text-[#292C29]/70 mb-4">
              Switch back to “All 12 Weeks” to review any completed milestone.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="px-4 py-2 rounded-lg bg-[#19352F] text-[#F3EFE5] text-xs font-medium cursor-pointer"
            >
              Show All 12 Weeks
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredWeeks.map((week) => {
              const actKey = getTaskKey(selectedCareer.id, week.weekNumber, 'activity');
              const taskKey = getTaskKey(selectedCareer.id, week.weekNumber, 'task');
              const actDone = Boolean(completedTasks[actKey]);
              const taskDone = Boolean(completedTasks[taskKey]);
              const weekComplete = actDone && taskDone;
              const isExpanded = expandedWeek === week.weekNumber;
              const phaseAccent = getPhaseAccent(week.weekNumber);

              return (
                <motion.div
                  key={week.weekNumber}
                  layout={!reduceMotion}
                  className={`rounded-2xl border transition-colors ${
                    weekComplete
                      ? 'bg-[#DCE2D4]/55 border-[#2D5D53]/30'
                      : 'bg-[#FAF7F0] border-[#19352F]/14 hover:border-[#2D5D53]/35'
                  }`}
                >
                  {/* Accordion Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedWeek(isExpanded ? null : week.weekNumber)
                    }
                    aria-expanded={isExpanded}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <span
                        className="font-serif text-2xl tabular-nums shrink-0"
                        style={{ color: weekComplete ? '#2D5D53' : phaseAccent }}
                      >
                        W{String(week.weekNumber).padStart(2, '0')}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#292C29]/60 mb-1">
                          <span style={{ color: phaseAccent }} className="font-medium">
                            {week.phase}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{week.estimatedHours} hrs</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              weekComplete
                                ? 'text-[#2D5D53] font-medium'
                                : 'text-[#C66B4F] font-medium'
                            }
                          >
                            {weekComplete
                              ? 'Milestone Complete'
                              : `${(actDone ? 1 : 0) + (taskDone ? 1 : 0)}/2 Tasks Done`}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl text-[#19352F] leading-snug">
                          {week.topic}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-[#19352F]/60 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-[#19352F]/10 space-y-4">
                          {/* Two Interactive Checklists: Activity + Practical Task */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            <motion.button
                              type="button"
                              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                              onClick={() =>
                                onToggleTask(selectedCareer.id, week.weekNumber, 'activity')
                              }
                              className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                                actDone
                                  ? 'bg-[#2D5D53]/12 border-[#2D5D53]/35'
                                  : 'bg-[#F3EFE5]/80 border-[#19352F]/14 hover:border-[#2D5D53]/45'
                              }`}
                            >
                              <motion.span
                                initial={false}
                                animate={actDone && !reduceMotion ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                                transition={{ duration: 0.25 }}
                                className="shrink-0 mt-0.5"
                              >
                                {actDone ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#2D5D53]" />
                                ) : (
                                  <Circle className="w-5 h-5 text-[#19352F]/40" />
                                )}
                              </motion.span>
                              <div>
                                <div className="text-xs font-medium text-[#2D5D53] mb-1">
                                  Recommended Activity
                                </div>
                                <p
                                  className={`text-sm leading-relaxed ${
                                    actDone
                                      ? 'line-through text-[#292C29]/55'
                                      : 'text-[#292C29]'
                                  }`}
                                >
                                  {week.recommendedActivity}
                                </p>
                              </div>
                            </motion.button>

                            <motion.button
                              type="button"
                              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                              onClick={() =>
                                onToggleTask(selectedCareer.id, week.weekNumber, 'task')
                              }
                              className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                                taskDone
                                  ? 'bg-[#2D5D53]/12 border-[#2D5D53]/35'
                                  : 'bg-[#F3EFE5]/80 border-[#19352F]/14 hover:border-[#C66B4F]/55'
                              }`}
                            >
                              <motion.span
                                initial={false}
                                animate={taskDone && !reduceMotion ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                                transition={{ duration: 0.25 }}
                                className="shrink-0 mt-0.5"
                              >
                                {taskDone ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#2D5D53]" />
                                ) : (
                                  <Circle className="w-5 h-5 text-[#19352F]/40" />
                                )}
                              </motion.span>
                              <div>
                                <div className="text-xs font-medium text-[#C66B4F] mb-1">
                                  Practical Task
                                </div>
                                <p
                                  className={`text-sm leading-relaxed ${
                                    taskDone
                                      ? 'line-through text-[#292C29]/55'
                                      : 'text-[#292C29]'
                                  }`}
                                >
                                  {week.practicalTask}
                                </p>
                              </div>
                            </motion.button>
                          </div>

                          {/* Expected Outcome + Target Skills */}
                          <div className="pt-3 border-t border-[#19352F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                            <div>
                              <span className="font-medium text-[#19352F]">Expected outcome: </span>
                              <span className="text-[#292C29]/80">{week.expectedOutcome}</span>
                            </div>
                            {week.targetSkills.length > 0 && (
                              <div className="text-[#2D5D53] font-medium shrink-0">
                                Focus: {week.targetSkills.join(' · ')}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </motion.div>
  );
}
