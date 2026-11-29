import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Compass,
  LayoutDashboard,
  Map,
  TrendingUp,
  UserPen,
} from 'lucide-react';
import type { StudentProfile, WorkspaceTab } from '../types/career';

interface WorkspaceLayoutProps {
  profile: StudentProfile;
  activeTab: WorkspaceTab;
  completionPercentage: number;
  selectedCareerTitle?: string;
  onSelectTab: (tab: WorkspaceTab) => void;
  onEditProfile: () => void;
  onGoHome: () => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{
  id: WorkspaceTab;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'explorer', label: 'Career Explorer', icon: Compass },
  { id: 'roadmap', label: 'My Roadmap', icon: Map },
  { id: 'progress', label: 'My Progress', icon: TrendingUp },
];

export function WorkspaceLayout({
  profile,
  activeTab,
  completionPercentage,
  selectedCareerTitle,
  onSelectTab,
  onEditProfile,
  onGoHome,
  children,
}: WorkspaceLayoutProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#F3EFE5] text-[#292C29] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-[264px] lg:shrink-0 lg:flex-col lg:justify-between border-r border-[#19352F]/12 bg-gradient-to-b from-[#EAE4D5]/75 via-[#EAE4D5]/55 to-[#DCE2D4]/45 px-6 py-8 sticky top-0 h-screen">
        <div>
          <button
            type="button"
            onClick={onGoHome}
            className="font-serif text-2xl tracking-tight text-[#19352F] hover:text-[#C66B4F] transition-colors cursor-pointer text-left block mb-9"
          >
            CareerCompass AI
          </button>

          <nav aria-label="Workspace sections" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#F3EFE5]'
                      : 'text-[#292C29]/75 hover:text-[#19352F] hover:bg-[#19352F]/6'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-active"
                      transition={
                        reduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-lg bg-[#19352F] -z-0"
                    />
                  )}
                  <Icon
                    className={`w-4 h-4 shrink-0 relative z-10 ${
                      isActive ? 'text-[#D4A359]' : 'text-[#2D5D53]/80'
                    }`}
                  />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {selectedCareerTitle && (
            <div className="mt-8 pt-6 border-t border-[#19352F]/12">
              <div className="text-xs text-[#2D5D53] font-medium mb-1">Active Career Path</div>
              <div className="font-serif text-lg text-[#19352F] leading-snug mb-3">
                {selectedCareerTitle}
              </div>
              <div className="flex items-center justify-between text-xs text-[#292C29]/70 mb-1.5 tabular-nums">
                <span>Roadmap completion</span>
                <span className="font-medium text-[#19352F]">{completionPercentage}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#19352F]/12 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#2D5D53] via-[#D4A359] to-[#C66B4F]"
                  initial={false}
                  animate={{ width: `${completionPercentage}%` }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Student Profile Summary */}
        <div className="pt-6 border-t border-[#19352F]/12">
          <div className="text-sm font-medium text-[#19352F] truncate">{profile.name}</div>
          <div className="text-xs text-[#292C29]/65 truncate mt-0.5">
            {profile.education} · {profile.hoursPerWeek} hrs/wk
          </div>
          <button
            type="button"
            onClick={onEditProfile}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#C66B4F] hover:text-[#19352F] transition-colors cursor-pointer"
          >
            <UserPen className="w-3.5 h-3.5" />
            <span>Edit Student Profile</span>
          </button>
        </div>
      </aside>

      {/* Mobile Compact Header */}
      <header className="lg:hidden border-b border-[#19352F]/12 bg-[#F3EFE5]/95 backdrop-blur-sm sticky top-0 z-30 px-4 h-14 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="font-serif text-xl text-[#19352F] whitespace-nowrap shrink-0 cursor-pointer"
        >
          CareerCompass AI
        </button>
        <button
          type="button"
          onClick={onEditProfile}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#19352F]/20 text-xs font-medium text-[#19352F] hover:bg-[#EAE4D5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <UserPen className="w-3.5 h-3.5 text-[#C66B4F]" />
          <span>Edit Profile</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-14">
        <div className="max-w-[1060px] mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-11">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile workspace navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#19352F]/14 bg-[#FAF7F0]/95 backdrop-blur-sm px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                isActive ? 'text-[#F3EFE5]' : 'text-[#292C29]/70 hover:text-[#19352F]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-active"
                  transition={
                    reduceMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 420, damping: 34 }
                  }
                  className="absolute inset-0 rounded-lg bg-[#19352F] -z-0"
                />
              )}
              <Icon
                className={`w-4 h-4 mb-0.5 relative z-10 ${
                  isActive ? 'text-[#D4A359]' : 'text-[#2D5D53]/75'
                }`}
              />
              <span className="truncate max-w-full relative z-10">
                {item.label.replace('My ', '')}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
