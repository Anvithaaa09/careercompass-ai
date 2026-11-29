import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CompassGraphic } from './CompassGraphic';

interface LandingPageProps {
  hasSavedProfile: boolean;
  savedStudentName?: string;
  onStartOnboarding: () => void;
  onOpenWorkspace: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Share Your Foundation',
    accent: '#2D5D53',
    description:
      'Outline your degree, current technical skills, areas of curiosity, and realistic weekly study hours in a two-minute guided intake.',
  },
  {
    number: '02',
    title: 'Receive Tailored Careers',
    accent: '#D4A359',
    description:
      'Explore technology career paths matched directly to your profile, with transparent reasoning on why each role fits your strengths.',
  },
  {
    number: '03',
    title: 'Diagnose Skill Gaps',
    accent: '#C66B4F',
    description:
      'Compare what you already know against industry expectations—separating existing strengths, skills to deepen, and true gaps.',
  },
  {
    number: '04',
    title: 'Follow a 12-Week Plan',
    accent: '#873F4B',
    description:
      'Work through weekly topics, practical tasks, and measurable outcomes while tracking every milestone in one calm workspace.',
  },
];

export function LandingPage({
  hasSavedProfile,
  savedStudentName,
  onStartOnboarding,
  onOpenWorkspace,
}: LandingPageProps) {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-40px' },
          transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="min-h-screen bg-[#F3EFE5] text-[#292C29] flex flex-col">
      {/* Top Bar Contract: 3 zones, single-line controls */}
      <header className="w-full border-b border-[#19352F]/12 bg-[#F3EFE5]/92 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-18 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-2xl tracking-tight text-[#19352F] whitespace-nowrap shrink-0"
          >
            CareerCompass AI
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#292C29]/75">
            <a
              href="#how-it-works"
              className="hover:text-[#2D5D53] transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#approach"
              className="hover:text-[#C66B4F] transition-colors whitespace-nowrap shrink-0"
            >
              Approach
            </a>
            {hasSavedProfile && (
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="text-[#873F4B] hover:text-[#19352F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Workspace
              </button>
            )}
          </nav>

          <div className="flex items-center shrink-0">
            <motion.button
              type="button"
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              onClick={hasSavedProfile ? onOpenWorkspace : onStartOnboarding}
              className="px-5 py-2.5 rounded-lg bg-[#19352F] text-[#F3EFE5] text-sm font-medium hover:bg-[#2D5D53] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hasSavedProfile ? 'Continue Workspace' : 'Discover Your Path'}
            </motion.button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section with subtle tonal ambient wash */}
        <section className="editorial-hero-wash">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-14 pb-20 lg:pt-20 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <motion.div
                className="lg:col-span-6 flex flex-col justify-center"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C66B4F] mb-5">
                  Editorial Career Guidance
                </p>

                <h1 className="font-serif text-[clamp(2.75rem,5vw,4.35rem)] leading-[1.03] tracking-tight text-[#19352F] headline-balance mb-6">
                  Your career deserves a clearer direction.
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#292C29]/80 max-w-[54ch] mb-9">
                  CareerCompass AI pairs your academic foundation and technical strengths with
                  structured career recommendations, honest skill gap diagnostics, and a focused
                  12-week learning roadmap built around your weekly schedule.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <motion.button
                    type="button"
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                    onClick={onStartOnboarding}
                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#19352F] text-[#F3EFE5] text-sm font-medium hover:bg-[#2D5D53] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Discover Your Path</span>
                    <ArrowRight className="w-4 h-4 text-[#D4A359] transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>

                  {hasSavedProfile && (
                    <motion.button
                      type="button"
                      whileHover={reduceMotion ? undefined : { y: -1 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      onClick={onOpenWorkspace}
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#19352F] border border-[#19352F]/25 rounded-lg bg-[#FAF7F0]/70 hover:bg-[#DCE2D4]/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Resume {savedStudentName ? `${savedStudentName}'s` : 'Saved'} Plan</span>
                    </motion.button>
                  )}
                </div>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-12 pt-7 border-t border-[#19352F]/12 grid grid-cols-3 gap-6 max-w-md"
                >
                  <div>
                    <div className="font-serif text-2xl text-[#2D5D53] tabular-nums">4</div>
                    <div className="text-xs text-[#292C29]/65 mt-0.5">Matched Careers</div>
                  </div>
                  <div>
                    <div className="font-serif text-2xl text-[#C66B4F] tabular-nums">3 Tiers</div>
                    <div className="text-xs text-[#292C29]/65 mt-0.5">Skill Gap Audit</div>
                  </div>
                  <div>
                    <div className="font-serif text-2xl text-[#873F4B] tabular-nums">12 Weeks</div>
                    <div className="text-xs text-[#292C29]/65 mt-0.5">Actionable Roadmap</div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                className="lg:col-span-6 flex"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <CompassGraphic />
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-t border-[#19352F]/12 bg-[#FAF7F0]/80 py-20 lg:py-24"
        >
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
            <motion.div {...fadeUp(0)} className="max-w-2xl mb-14">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#2D5D53] mb-3">
                How It Works
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#19352F] leading-tight headline-balance">
                Four deliberate stages from uncertainty to weekly execution.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  {...fadeUp(index * 0.08)}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-6 border-t-2 flex flex-col rounded-b-xl transition-colors"
                  style={{ borderTopColor: step.accent }}
                >
                  <span
                    className="font-serif text-3xl tabular-nums mb-4"
                    style={{ color: step.accent }}
                  >
                    {step.number}
                  </span>
                  <h3 className="font-serif text-2xl text-[#19352F] mb-3">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#292C29]/75">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Approach Showcase */}
        <section id="approach" className="border-t border-[#19352F]/12 py-20 lg:py-24">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <motion.div {...fadeUp(0)} className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C66B4F] mb-3">
                  Platform Philosophy
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#19352F] leading-tight headline-balance mb-5">
                  Built for real progress, not endless bookmarks.
                </h2>
                <p className="text-base leading-relaxed text-[#292C29]/75 mb-7">
                  Students rarely struggle from a shortage of tutorials—they struggle to know
                  which skills actually matter for their target role and in what sequence to learn
                  them.
                </p>
                <button
                  type="button"
                  onClick={onStartOnboarding}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#19352F] underline underline-offset-4 decoration-[#C66B4F] hover:text-[#873F4B] transition-colors cursor-pointer"
                >
                  <span>Start your guided profile</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.div>

              <motion.div
                {...fadeUp(0.1)}
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                <motion.div
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="p-7 rounded-xl bg-gradient-to-b from-[#FAF7F0] to-[#DCE2D4]/45 border border-[#2D5D53]/18"
                >
                  <div className="text-xs font-medium text-[#2D5D53] mb-3">
                    Skill Gap Clarity
                  </div>
                  <h3 className="font-serif text-2xl text-[#19352F] mb-3">
                    Honest separation of strengths and gaps
                  </h3>
                  <p className="text-sm leading-relaxed text-[#292C29]/75 mb-6">
                    Every recommended career is audited against your exact skills—showing what you
                    already possess, what needs deepening, and what to learn next.
                  </p>
                  <div className="space-y-2.5 text-xs pt-4 border-t border-[#19352F]/10">
                    <div className="flex items-center justify-between">
                      <span className="text-[#2D5D53] font-medium">Already Possessed</span>
                      <span className="text-[#292C29]/70">Verified strengths</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#9E7332] font-medium">Needs Improvement</span>
                      <span className="text-[#292C29]/65">Bridge to production</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#C66B4F] font-medium">Missing Capabilities</span>
                      <span className="text-[#292C29]/65">Prioritized in Weeks 1–8</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="p-7 rounded-xl bg-gradient-to-br from-[#19352F] via-[#21463E] to-[#2D5D53] text-[#F3EFE5]"
                >
                  <div className="text-xs font-medium text-[#D4A359] mb-3">
                    Structured Cadence
                  </div>
                  <h3 className="font-serif text-2xl text-[#F3EFE5] mb-3">
                    Twelve weeks calibrated to your hours
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F3EFE5]/85 mb-6">
                    Whether you have 5 hours alongside classes or 20 hours during break, every week
                    pairs a focused study activity with one concrete practical deliverable.
                  </p>
                  <div className="space-y-2.5 text-xs pt-4 border-t border-[#F3EFE5]/15">
                    <div className="flex items-center justify-between">
                      <span className="text-[#F3EFE5]">Weeks 01–04</span>
                      <span className="text-[#DCE2D4]">Foundations & Core Gaps</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#F3EFE5]">Weeks 05–08</span>
                      <span className="text-[#D4A359]">Applied Systems</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#F3EFE5]">Weeks 09–12</span>
                      <span className="text-[#E7A38E]">Portfolio & Readiness</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#19352F]/12 bg-[#EAE4D5]/60 py-10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#292C29]/70">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg text-[#19352F]">CareerCompass AI</span>
            <span aria-hidden="true">·</span>
            <span>AI-Powered Career Development Platform</span>
          </div>
          <button
            type="button"
            onClick={onStartOnboarding}
            className="text-sm font-medium text-[#19352F] hover:text-[#C66B4F] transition-colors cursor-pointer"
          >
            Begin Career Assessment
          </button>
        </div>
      </footer>
    </div>
  );
}
