import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  Map,
  TrendingUp,
} from 'lucide-react';
import type {
  CareerRecommendation,
  RoadmapWeek,
  SkillGapAnalysis,
  SourceMetadata,
  StudentProfile,
  TaskCompletionMap,
  WorkspaceTab,
} from '../types/career';
import { computeProgressMetrics, getTaskKey } from '../lib/storage';
import { AnimatedNumber } from './AnimatedNumber';

interface DashboardViewProps {
  profile: StudentProfile;
  recommendations: CareerRecommendation[];
  selectedCareer: CareerRecommendation | null;
  skillGap: SkillGapAnalysis | null;
  roadmap: RoadmapWeek[];
  completedTasks: TaskCompletionMap;
  planMeta: SourceMetadata | null;
  isLoadingPlan: boolean;
  onToggleTask: (careerId: string, weekNumber: number, kind: 'activity' | 'task') => void;
  onNavigateTab: (tab: WorkspaceTab) => void;
  onSelectCareer: (career: CareerRecommendation) => void;
}

export function DashboardView({
  profile,
  recommendations,
  selectedCareer,
  skillGap,
  roadmap,
  completedTasks,
  planMeta,
  isLoadingPlan,
  onToggleTask,
  onNavigateTab,
  onSelectCareer,
}: DashboardViewProps) {
  const reduceMotion = useReducedMotion();
  const metrics = computeProgressMetrics(
    selectedCareer?.id ?? null,
    roadmap,
    completedTasks
  );

  const currentWeek =
    roadmap.find((w) => w.weekNumber === metrics.currentWeekNumber) ?? roadmap[0] ?? null;

  const totalGapsEvaluated = skillGap
    ? skillGap.possessed.length + skillGap.needsImprovement.length + skillGap.missing.length
    : 0;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-10"
    >
      {/* Editorial Greeting Header */}
      <header className="pb-7 border-b border-[#19352F]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-2">
            Student Workspace
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#19352F] leading-tight">
            Welcome back, {profile.name.split(' ')[0]}.
          </h1>
          <p className="text-sm text-[#292C29]/70 mt-2">
            {profile.education} · {profile.yearOfStudy} · {profile.hoursPerWeek} hrs/week available
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={reduceMotion ? undefined : { y: -1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          onClick={() => onNavigateTab('explorer')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2D5D53]/30 bg-[#FAF7F0] text-sm font-medium text-[#19352F] hover:bg-[#DCE2D4]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Compass className="w-4 h-4 text-[#C66B4F]" />
          <span>Explore {recommendations.length} Career Matches</span>
        </motion.button>
      </header>

      {/* Active Career & KPI Strip */}
      {selectedCareer ? (
        <>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Active Career Summary */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 bg-gradient-to-br from-[#19352F] via-[#21473F] to-[#2D5D53] text-[#F3EFE5] rounded-2xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#D4A359]/12 blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 text-xs text-[#D4A359] mb-3">
                  <span className="uppercase tracking-[0.12em] font-medium">
                    Active Career Direction
                  </span>
                  <span>{selectedCareer.alignmentLevel}</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#F3EFE5] leading-tight mb-3">
                  {selectedCareer.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#F3EFE5]/85 mb-6">
                  {selectedCareer.matchReason}
                </p>
              </div>

              <div className="relative z-10 pt-5 border-t border-[#F3EFE5]/15 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#DCE2D4]">
                  {planMeta?.source === 'gemini'
                    ? 'Plan generated via Gemini AI'
                    : 'Plan built via curated career-skill mapping'}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('roadmap')}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#F3EFE5] hover:text-[#D4A359] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Open Full 12-Week Roadmap</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>

            {/* 4-Metric Editorial Grid with Harmonious Accent Tones */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <motion.div
                whileHover={reduceMotion ? undefined : { y: -2 }}
                className="bg-[#FAF7F0] border border-[#2D5D53]/20 rounded-xl p-5 flex flex-col justify-between"
              >
                <span className="text-xs font-medium text-[#2D5D53]">Overall Progress</span>
                <div className="font-serif text-4xl text-[#19352F] mt-3">
                  <AnimatedNumber value={metrics.percentage} suffix="%" />
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#19352F]/10 overflow-hidden mt-3">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#2D5D53] to-[#D4A359]"
                    initial={false}
                    animate={{ width: `${metrics.percentage}%` }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.div>

              <motion.div
                whileHover={reduceMotion ? undefined : { y: -2 }}
                className="bg-[#FAF7F0] border border-[#B69A70]/35 rounded-xl p-5 flex flex-col justify-between"
              >
                <span className="text-xs font-medium text-[#9E7332]">Completed Milestones</span>
                <div className="font-serif text-4xl text-[#19352F] mt-3 tabular-nums">
                  <AnimatedNumber value={metrics.completedMilestones} />
                  <span className="text-xl text-[#292C29]/45"> / {metrics.totalMilestones || 12}</span>
                </div>
                <span className="text-xs text-[#292C29]/60 mt-2">Weeks finished</span>
              </motion.div>

              <motion.div
                whileHover={reduceMotion ? undefined : { y: -2 }}
                className="bg-[#FAF7F0] border border-[#C66B4F]/28 rounded-xl p-5 flex flex-col justify-between"
              >
                <span className="text-xs font-medium text-[#C66B4F]">Remaining Tasks</span>
                <div className="font-serif text-4xl text-[#873F4B] mt-3">
                  <AnimatedNumber value={metrics.remainingTasksCount} />
                </div>
                <span className="text-xs text-[#292C29]/60 mt-2 tabular-nums">
                  {metrics.completedTasksCount} of {metrics.totalTasks} done
                </span>
              </motion.div>

              <motion.div
                whileHover={reduceMotion ? undefined : { y: -2 }}
                className="bg-gradient-to-br from-[#FAF7F0] to-[#DCE2D4]/45 border border-[#19352F]/14 rounded-xl p-5 flex flex-col justify-between"
              >
                <span className="text-xs font-medium text-[#19352F]/70">Logged Study Time</span>
                <div className="font-serif text-4xl text-[#2D5D53] mt-3 tabular-nums">
                  <AnimatedNumber value={metrics.estimatedHoursCompleted} suffix="h" />
                </div>
                <span className="text-xs text-[#292C29]/60 mt-2 tabular-nums">
                  Target: {profile.hoursPerWeek} hrs/wk
                </span>
              </motion.div>
            </div>
          </section>

          {/* Skill Gap Snapshot + Up Next Week */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Skill Gap Snapshot */}
            <div className="lg:col-span-5 bg-[#FAF7F0] border border-[#19352F]/12 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-serif text-2xl text-[#19352F]">Skill Gap Snapshot</h2>
                <button
                  type="button"
                  onClick={() => onNavigateTab('roadmap')}
                  className="text-xs font-medium text-[#C66B4F] hover:text-[#19352F] transition-colors cursor-pointer"
                >
                  Full Analysis
                </button>
              </div>

              {isLoadingPlan ? (
                <p className="text-sm text-[#292C29]/65 py-6">
                  Evaluating your skills against {selectedCareer.title}...
                </p>
              ) : skillGap ? (
                <>
                  <p className="text-sm leading-relaxed text-[#292C29]/75 mb-5">
                    {skillGap.summary}
                  </p>

                  {/* Segmented ratio bar */}
                  {totalGapsEvaluated > 0 && (
                    <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-[#EAE4D5] mb-5">
                      <motion.div
                        className="bg-[#2D5D53]"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(skillGap.possessed.length / totalGapsEvaluated) * 100}%`,
                        }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      />
                      <motion.div
                        className="bg-[#D4A359]"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(skillGap.needsImprovement.length / totalGapsEvaluated) * 100}%`,
                        }}
                        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                      />
                      <motion.div
                        className="bg-[#C66B4F]"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(skillGap.missing.length / totalGapsEvaluated) * 100}%`,
                        }}
                        transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  )}

                  <div className="space-y-3 text-sm pt-2 border-t border-[#19352F]/10">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#2D5D53] font-medium">Already Possessed</span>
                      <span className="font-medium text-[#2D5D53] tabular-nums">
                        {skillGap.possessed.length} skills
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#9E7332] font-medium">Needs Improvement</span>
                      <span className="font-medium text-[#9E7332] tabular-nums">
                        {skillGap.needsImprovement.length} skills
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#C66B4F] font-medium">Missing Skills</span>
                      <span className="font-medium text-[#C66B4F] tabular-nums">
                        {skillGap.missing.length} skills
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-[#292C29]/65 py-4">
                  Select a career to inspect your detailed skill gap breakdown.
                </p>
              )}
            </div>

            {/* Current Week Focus */}
            <div className="lg:col-span-7 bg-[#FAF7F0] border border-[#19352F]/12 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-medium text-[#C66B4F] uppercase tracking-[0.1em]">
                    Current Focus · Week {String(currentWeek?.weekNumber ?? 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-serif text-2xl text-[#19352F] mt-1">
                    {currentWeek ? currentWeek.topic : 'Building your weekly schedule'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('progress')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D5D53] hover:text-[#C66B4F] transition-colors cursor-pointer shrink-0"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>View Progress</span>
                </button>
              </div>

              {isLoadingPlan ? (
                <p className="text-sm text-[#292C29]/65 py-6">
                  Sequencing your 12-week roadmap...
                </p>
              ) : currentWeek ? (
                <div className="space-y-3 mt-4">
                  {(
                    [
                      {
                        kind: 'activity' as const,
                        label: 'Recommended Activity',
                        text: currentWeek.recommendedActivity,
                      },
                      {
                        kind: 'task' as const,
                        label: 'Practical Task',
                        text: currentWeek.practicalTask,
                      },
                    ] as const
                  ).map((item) => {
                    const checked = Boolean(
                      completedTasks[
                        getTaskKey(selectedCareer.id, currentWeek.weekNumber, item.kind)
                      ]
                    );
                    return (
                      <motion.button
                        key={item.kind}
                        type="button"
                        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                        onClick={() =>
                          onToggleTask(selectedCareer.id, currentWeek.weekNumber, item.kind)
                        }
                        className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer ${
                          checked
                            ? 'bg-[#DCE2D4]/65 border-[#2D5D53]/30'
                            : 'bg-[#F3EFE5]/80 border-[#19352F]/14 hover:border-[#2D5D53]/45'
                        }`}
                      >
                        <motion.span
                          initial={false}
                          animate={checked && !reduceMotion ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                          transition={{ duration: 0.25 }}
                          className="shrink-0 mt-0.5"
                        >
                          {checked ? (
                            <CheckCircle2 className="w-5 h-5 text-[#2D5D53]" />
                          ) : (
                            <Circle className="w-5 h-5 text-[#19352F]/40" />
                          )}
                        </motion.span>
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-[#C66B4F] mb-1">
                            {item.label}
                          </div>
                          <div
                            className={`text-sm leading-relaxed ${
                              checked ? 'line-through text-[#292C29]/55' : 'text-[#292C29]'
                            }`}
                          >
                            {item.text}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}

                  <div className="pt-3 flex items-center justify-between text-xs text-[#292C29]/70">
                    <span>Expected outcome: {currentWeek.expectedOutcome}</span>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('roadmap')}
                      className="inline-flex items-center gap-1 font-medium text-[#2D5D53] hover:text-[#C66B4F] transition-colors shrink-0 ml-4 cursor-pointer"
                    >
                      <Map className="w-3.5 h-3.5" />
                      <span>All 12 Weeks</span>
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        </>
      ) : (
        <section className="bg-[#FAF7F0] border border-[#19352F]/14 rounded-2xl p-8 sm:p-10">
          <h2 className="font-serif text-3xl text-[#19352F] mb-3">
            Select a career path to generate your roadmap
          </h2>
          <p className="text-sm sm:text-base text-[#292C29]/75 mb-7 max-w-2xl">
            We have matched {recommendations.length} technology roles to your background. Pick one
            below or open Career Explorer to compare essential skills and match rationale.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className="p-5 rounded-xl bg-[#F3EFE5] border border-[#19352F]/14 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-xs text-[#C66B4F] font-medium mb-1">
                    {rec.alignmentLevel}
                  </div>
                  <h3 className="font-serif text-2xl text-[#19352F] mb-1.5">{rec.title}</h3>
                  <p className="text-sm text-[#292C29]/75">{rec.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCareer(rec)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#19352F] text-[#F3EFE5] text-sm font-medium hover:bg-[#2D5D53] transition-colors cursor-pointer"
                >
                  <span>Select Career</span>
                  <ArrowRight className="w-4 h-4 text-[#D4A359]" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
