import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';
import type {
  AppView,
  CareerCompassStorage,
  CareerPlanCache,
  CareerRecommendation,
  StudentProfile,
  WorkspaceTab,
} from './types/career';
import {
  computeProgressMetrics,
  getTaskKey,
  loadWorkspaceState,
  saveWorkspaceState,
} from './lib/storage';
import { fetchCareerRecommendations, fetchCareerRoadmap } from './lib/api';
import { LandingPage } from './components/LandingPage';
import { OnboardingFlow } from './components/OnboardingFlow';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { DashboardView } from './components/DashboardView';
import { CareerExplorerView } from './components/CareerExplorerView';
import { RoadmapView } from './components/RoadmapView';
import { ProgressView } from './components/ProgressView';
import { AnalysisLoadingState } from './components/AnalysisLoadingState';

export default function App() {
  const [storage, setStorage] = useState<CareerCompassStorage>(() => loadWorkspaceState());
  const [view, setView] = useState<AppView>('landing');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('dashboard');

  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);
  const [recommendationsError, setRecommendationsError] = useState<string | null>(null);

  const [isLoadingPlan, setIsLoadingPlan] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);

  // Sync every state update immediately to localStorage
  useEffect(() => {
    saveWorkspaceState(storage);
  }, [storage]);

  const selectedCareer = useMemo<CareerRecommendation | null>(() => {
    if (!storage.selectedCareerId) return null;
    return (
      storage.recommendations.find((c) => c.id === storage.selectedCareerId) ??
      storage.recommendations[0] ??
      null
    );
  }, [storage.recommendations, storage.selectedCareerId]);

  const activePlan: CareerPlanCache | null = useMemo(() => {
    if (!selectedCareer) return null;
    return storage.plansByCareer[selectedCareer.id] ?? null;
  }, [selectedCareer, storage.plansByCareer]);

  const progressMetrics = useMemo(() => {
    return computeProgressMetrics(
      selectedCareer?.id ?? null,
      activePlan?.roadmap ?? [],
      storage.completedTasks
    );
  }, [selectedCareer?.id, activePlan?.roadmap, storage.completedTasks]);

  const loadPlanForCareer = useCallback(
    async (profile: StudentProfile, career: CareerRecommendation, forceRefresh = false) => {
      if (!forceRefresh && storage.plansByCareer[career.id]) {
        return;
      }
      setIsLoadingPlan(true);
      setPlanError(null);
      try {
        const result = await fetchCareerRoadmap(profile, career);
        setStorage((prev) => ({
          ...prev,
          selectedCareerId: career.id,
          plansByCareer: {
            ...prev.plansByCareer,
            [career.id]: {
              skillGap: result.skillGap,
              roadmap: result.roadmap,
              meta: result.meta,
            },
          },
        }));
      } catch (err) {
        setPlanError(
          err instanceof Error ? err.message : 'Could not build your skill gap and roadmap.'
        );
      } finally {
        setIsLoadingPlan(false);
      }
    },
    [storage.plansByCareer]
  );

  const generateRecommendations = useCallback(async (profile: StudentProfile) => {
    setIsLoadingRecommendations(true);
    setRecommendationsError(null);
    try {
      const { recommendations, meta } = await fetchCareerRecommendations(profile);
      const topCareer = recommendations[0] ?? null;

      setStorage((prev) => ({
        ...prev,
        profile,
        recommendations,
        recommendationsMeta: meta,
        selectedCareerId: topCareer ? topCareer.id : null,
        plansByCareer: {},
      }));

      if (topCareer) {
        setIsLoadingPlan(true);
        setPlanError(null);
        try {
          const planResult = await fetchCareerRoadmap(profile, topCareer);
          setStorage((prev) => ({
            ...prev,
            plansByCareer: {
              ...prev.plansByCareer,
              [topCareer.id]: {
                skillGap: planResult.skillGap,
                roadmap: planResult.roadmap,
                meta: planResult.meta,
              },
            },
          }));
        } catch (planErr) {
          setPlanError(
            planErr instanceof Error
              ? planErr.message
              : 'Could not generate roadmap for the selected career.'
          );
        } finally {
          setIsLoadingPlan(false);
        }
      }
    } catch (err) {
      setRecommendationsError(
        err instanceof Error ? err.message : 'Could not generate career recommendations.'
      );
    } finally {
      setIsLoadingRecommendations(false);
    }
  }, []);

  const handleOnboardingComplete = async (profile: StudentProfile) => {
    setStorage((prev) => ({
      ...prev,
      profile,
      completedTasks: prev.profile?.name === profile.name ? prev.completedTasks : {},
    }));
    setView('workspace');
    setActiveTab('explorer');
    await generateRecommendations(profile);
  };

  const handleSelectCareer = async (career: CareerRecommendation) => {
    setStorage((prev) => ({
      ...prev,
      selectedCareerId: career.id,
    }));
    setActiveTab('roadmap');
    if (storage.profile && !storage.plansByCareer[career.id]) {
      await loadPlanForCareer(storage.profile, career);
    }
  };

  const handleToggleTask = (
    careerId: string,
    weekNumber: number,
    kind: 'activity' | 'task'
  ) => {
    const key = getTaskKey(careerId, weekNumber, kind);
    setStorage((prev) => ({
      ...prev,
      completedTasks: {
        ...prev.completedTasks,
        [key]: !prev.completedTasks[key],
      },
    }));
  };

  const handleResetCareerProgress = (careerId: string) => {
    setStorage((prev) => {
      const nextCompleted = { ...prev.completedTasks };
      Object.keys(nextCompleted).forEach((key) => {
        if (key.startsWith(`${careerId}:`)) {
          delete nextCompleted[key];
        }
      });
      return {
        ...prev,
        completedTasks: nextCompleted,
      };
    });
  };

  const handleOpenWorkspace = () => {
    if (!storage.profile) {
      setView('onboarding');
      return;
    }
    setView('workspace');
    if (storage.recommendations.length === 0) {
      setActiveTab('explorer');
      generateRecommendations(storage.profile);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LandingPage
              hasSavedProfile={Boolean(storage.profile)}
              savedStudentName={storage.profile?.name}
              onStartOnboarding={() => setView('onboarding')}
              onOpenWorkspace={handleOpenWorkspace}
            />
          </motion.div>
        )}

        {view === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <OnboardingFlow
              initialProfile={storage.profile}
              onComplete={handleOnboardingComplete}
              onCancel={() => setView(storage.profile ? 'workspace' : 'landing')}
            />
          </motion.div>
        )}

        {view === 'workspace' && storage.profile && (
          <motion.div
            key="workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <WorkspaceLayout
              profile={storage.profile}
              activeTab={activeTab}
              completionPercentage={progressMetrics.percentage}
              selectedCareerTitle={selectedCareer?.title}
              onSelectTab={setActiveTab}
              onEditProfile={() => setView('onboarding')}
              onGoHome={() => setView('landing')}
            >
              {isLoadingRecommendations ? (
                <AnalysisLoadingState
                  title={`Mapping career directions for ${storage.profile.name.split(' ')[0]}`}
                  stages={[
                    'Reviewing your academic background and technical skills...',
                    'Evaluating technology career alignments and growth paths...',
                    'Preparing personalized rationale for each recommendation...',
                  ]}
                />
              ) : recommendationsError ? (
                <div className="bg-[#FAF7F0] border border-[#873F4B]/30 rounded-2xl p-8 max-w-xl mx-auto my-8">
                  <div className="flex items-start gap-3 text-[#873F4B] mb-4">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <h2 className="font-serif text-2xl text-[#19352F]">
                        Unable to load career matches
                      </h2>
                      <p className="text-sm text-[#292C29]/80 mt-1">{recommendationsError}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => storage.profile && generateRecommendations(storage.profile)}
                    className="px-5 py-2.5 rounded-lg bg-[#19352F] text-[#F3EFE5] text-sm font-medium hover:bg-[#19352F]/90 transition-colors cursor-pointer"
                  >
                    Retry Analysis
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {activeTab === 'dashboard' && (
                    <motion.div
                      key="tab-dashboard"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <DashboardView
                        profile={storage.profile}
                        recommendations={storage.recommendations}
                        selectedCareer={selectedCareer}
                        skillGap={activePlan?.skillGap ?? null}
                        roadmap={activePlan?.roadmap ?? []}
                        completedTasks={storage.completedTasks}
                        planMeta={activePlan?.meta ?? null}
                        isLoadingPlan={isLoadingPlan}
                        onToggleTask={handleToggleTask}
                        onNavigateTab={setActiveTab}
                        onSelectCareer={handleSelectCareer}
                      />
                    </motion.div>
                  )}

                  {activeTab === 'explorer' && (
                    <motion.div
                      key="tab-explorer"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <CareerExplorerView
                        profile={storage.profile}
                        recommendations={storage.recommendations}
                        selectedCareerId={selectedCareer?.id ?? null}
                        recommendationsMeta={storage.recommendationsMeta}
                        isRefreshing={isLoadingRecommendations}
                        onSelectCareer={handleSelectCareer}
                        onRefreshRecommendations={() =>
                          storage.profile && generateRecommendations(storage.profile)
                        }
                      />
                    </motion.div>
                  )}

                  {activeTab === 'roadmap' && (
                    <motion.div
                      key="tab-roadmap"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <RoadmapView
                        selectedCareer={selectedCareer}
                        skillGap={activePlan?.skillGap ?? null}
                        roadmap={activePlan?.roadmap ?? []}
                        planMeta={activePlan?.meta ?? null}
                        completedTasks={storage.completedTasks}
                        isLoading={isLoadingPlan}
                        error={planError}
                        onToggleTask={handleToggleTask}
                        onGoToExplorer={() => setActiveTab('explorer')}
                        onRetryPlan={() =>
                          storage.profile &&
                          selectedCareer &&
                          loadPlanForCareer(storage.profile, selectedCareer, true)
                        }
                      />
                    </motion.div>
                  )}

                  {activeTab === 'progress' && (
                    <motion.div
                      key="tab-progress"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ProgressView
                        selectedCareer={selectedCareer}
                        roadmap={activePlan?.roadmap ?? []}
                        completedTasks={storage.completedTasks}
                        onToggleTask={handleToggleTask}
                        onResetCareerProgress={handleResetCareerProgress}
                        onGoToExplorer={() => setActiveTab('explorer')}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </WorkspaceLayout>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
