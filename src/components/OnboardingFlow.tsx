import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Plus, X } from 'lucide-react';
import type { StudentProfile } from '../types/career';

interface OnboardingFlowProps {
  initialProfile: StudentProfile | null;
  onComplete: (profile: StudentProfile) => void;
  onCancel: () => void;
}

const YEAR_OPTIONS = [
  '1st Year Undergraduate',
  '2nd Year Undergraduate',
  '3rd Year Undergraduate',
  '4th Year / Final Year',
  'Master’s / Graduate Student',
  'Recent Graduate / Career Switcher',
];

const SKILL_GROUPS: Array<{ category: string; accent: string; items: string[] }> = [
  {
    category: 'Languages',
    accent: '#19352F',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Go', 'SQL'],
  },
  {
    category: 'Web & Systems',
    accent: '#2D5D53',
    items: ['React', 'HTML/CSS', 'Node.js', 'REST APIs', 'Git', 'Tailwind CSS', 'Testing'],
  },
  {
    category: 'Data, AI & Cloud',
    accent: '#C66B4F',
    items: ['Pandas', 'Scikit-Learn', 'PyTorch', 'Data Visualization', 'Docker', 'Linux', 'Figma'],
  },
];

const INTEREST_OPTIONS = [
  'Artificial Intelligence & ML',
  'Full-Stack Systems',
  'Product Engineering',
  'Data & Analytics',
  'Cloud Infrastructure',
  'Cybersecurity',
  'Human-Computer Interaction',
  'Developer Tools',
  'Mobile & Cross-Platform',
  'Backend & Distributed Systems',
];

const TARGET_ROLE_OPTIONS = [
  'Open to AI suggestions',
  'Full-Stack Software Engineer',
  'AI Product & LLM Engineer',
  'Machine Learning Engineer',
  'Data Scientist & Analytics Engineer',
  'Frontend & Design Engineer',
  'Cloud & Platform Engineer',
  'Cybersecurity & AppSec Engineer',
  'Backend & Distributed Systems Engineer',
];

const TOTAL_STEPS = 6;

export function OnboardingFlow({
  initialProfile,
  onComplete,
  onCancel,
}: OnboardingFlowProps) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);

  const [name, setName] = useState(initialProfile?.name ?? '');
  const [education, setEducation] = useState(initialProfile?.education ?? '');
  const [yearOfStudy, setYearOfStudy] = useState(
    initialProfile?.yearOfStudy ?? '3rd Year Undergraduate'
  );
  const [skills, setSkills] = useState<string[]>(initialProfile?.skills ?? []);
  const [customSkill, setCustomSkill] = useState('');
  const [interests, setInterests] = useState<string[]>(initialProfile?.interests ?? []);
  const [customInterest, setCustomInterest] = useState('');
  const [targetRole, setTargetRole] = useState(
    initialProfile?.targetRole ?? 'Open to AI suggestions'
  );
  const [customRole, setCustomRole] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(
    initialProfile?.hoursPerWeek ?? 10
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  const toggleItem = (list: string[], setList: (next: string[]) => void, item: string) => {
    setValidationError(null);
    if (list.includes(item)) {
      setList(list.filter((entry) => entry !== item));
    } else {
      setList([...list, item]);
    }
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSkills([...skills, trimmed]);
    }
    setCustomSkill('');
    setValidationError(null);
  };

  const addCustomInterest = () => {
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (!interests.some((i) => i.toLowerCase() === trimmed.toLowerCase())) {
      setInterests([...interests, trimmed]);
    }
    setCustomInterest('');
    setValidationError(null);
  };

  const validateStep = (currentStep: number): boolean => {
    if (currentStep === 1 && name.trim().length < 2) {
      setValidationError('Please enter your name so we can personalize your workspace.');
      return false;
    }
    if (currentStep === 2 && education.trim().length < 2) {
      setValidationError('Please share your degree, major, or learning program.');
      return false;
    }
    if (currentStep === 3 && skills.length === 0) {
      setValidationError('Select at least one skill (or add one you are currently learning).');
      return false;
    }
    if (currentStep === 4 && interests.length === 0) {
      setValidationError('Choose at least one area of interest to guide your career matching.');
      return false;
    }
    setValidationError(null);
    return true;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    if (step < TOTAL_STEPS) {
      setDirection(1);
      setStep((s) => s + 1);
    } else {
      const resolvedRole = customRole.trim() || targetRole || 'Open to AI suggestions';
      onComplete({
        name: name.trim(),
        education: education.trim(),
        yearOfStudy,
        skills,
        interests,
        targetRole: resolvedRole,
        hoursPerWeek,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  const goBack = () => {
    setValidationError(null);
    if (step > 1) {
      setDirection(-1);
      setStep((s) => s - 1);
    } else {
      onCancel();
    }
  };

  const fillExampleStudent = () => {
    setName('Ananya Rao');
    setEducation('B.S. Computer Science');
    setYearOfStudy('3rd Year Undergraduate');
    setSkills(['Python', 'JavaScript', 'HTML/CSS', 'SQL', 'Git']);
    setInterests(['Artificial Intelligence & ML', 'Product Engineering', 'Full-Stack Systems']);
    setTargetRole('AI Product & LLM Engineer');
    setHoursPerWeek(12);
    setValidationError(null);
  };

  const stepVariants = reduceMotion
    ? { initial: {}, animate: {}, exit: {} }
    : {
        initial: (dir: number) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
        animate: { opacity: 1, x: 0 },
        exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -28 : 28 }),
      };

  return (
    <div className="min-h-screen bg-[#F3EFE5] editorial-hero-wash text-[#292C29] flex flex-col">
      {/* Minimal Header */}
      <header className="border-b border-[#19352F]/12 bg-[#F3EFE5]/95 backdrop-blur-sm">
        <div className="max-w-[960px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="font-serif text-xl text-[#19352F] hover:text-[#C66B4F] transition-colors cursor-pointer"
          >
            CareerCompass AI
          </button>

          {/* Interactive step progress markers */}
          <div className="hidden sm:flex items-center gap-2">
            {Array.from({ length: TOTAL_STEPS }).map((_, idx) => {
              const sNum = idx + 1;
              const isCurrent = sNum === step;
              const isDone = sNum < step;
              return (
                <div
                  key={sNum}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-8 bg-[#C66B4F]'
                      : isDone
                      ? 'w-5 bg-[#2D5D53]'
                      : 'w-4 bg-[#19352F]/15'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#292C29]/70 tabular-nums">
            <span>
              Step {String(step).padStart(2, '0')} of {String(TOTAL_STEPS).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onCancel}
              className="text-[#292C29]/60 hover:text-[#19352F] transition-colors cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>
        {/* Progress gradient bar */}
        <div className="w-full h-[3px] bg-[#19352F]/10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#19352F] via-[#2D5D53] to-[#C66B4F]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </header>

      {/* Main Guided Form */}
      <main className="flex-1 flex items-center justify-center px-6 py-10 sm:py-16">
        <div className="w-full max-w-[680px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FAF7F0] border border-[#19352F]/14 rounded-2xl p-7 sm:p-11 shadow-[0_12px_36px_-18px_rgba(25,53,47,0.12)]"
            >
              {step === 1 && (
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-3">
                    01 · Introduction
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] mb-3 headline-balance">
                    First, what should we call you?
                  </h1>
                  <p className="text-sm sm:text-base text-[#292C29]/75 mb-8">
                    Your profile and roadmap progress are stored locally in your browser so you can
                    return anytime.
                  </p>

                  <label className="block text-sm font-medium text-[#19352F] mb-2" htmlFor="student-name">
                    Full Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setValidationError(null);
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && goNext()}
                    placeholder="e.g., Maya Lin"
                    autoFocus
                    className="w-full px-4 py-3.5 rounded-lg bg-[#F3EFE5] border border-[#19352F]/20 text-[#292C29] placeholder:text-[#292C29]/40 focus:border-[#2D5D53] focus:outline-none text-base transition-colors"
                  />

                  <div className="mt-6 pt-5 border-t border-[#19352F]/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#292C29]/60">
                      Exploring quickly? Fill in a sample CS student profile.
                    </span>
                    <button
                      type="button"
                      onClick={fillExampleStudent}
                      className="text-xs font-medium text-[#C66B4F] hover:text-[#19352F] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                    >
                      Use Sample Profile
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5D53] mb-3">
                    02 · Academic Context
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] mb-3 headline-balance">
                    Tell us about your education and year of study.
                  </h1>
                  <p className="text-sm sm:text-base text-[#292C29]/75 mb-7">
                    This helps calibrate role expectations and how deeply to pace technical topics.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label
                        className="block text-sm font-medium text-[#19352F] mb-2"
                        htmlFor="student-education"
                      >
                        Degree, Major, or Program
                      </label>
                      <input
                        id="student-education"
                        type="text"
                        value={education}
                        onChange={(e) => {
                          setEducation(e.target.value);
                          setValidationError(null);
                        }}
                        placeholder="e.g., B.Tech Computer Science, B.S. Data Science, Self-Taught"
                        autoFocus
                        className="w-full px-4 py-3.5 rounded-lg bg-[#F3EFE5] border border-[#19352F]/20 text-[#292C29] placeholder:text-[#292C29]/40 focus:border-[#2D5D53] focus:outline-none text-base transition-colors"
                      />
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#19352F] mb-2.5">
                        Year of Study
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {YEAR_OPTIONS.map((option) => {
                          const active = yearOfStudy === option;
                          return (
                            <motion.button
                              key={option}
                              type="button"
                              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                              onClick={() => setYearOfStudy(option)}
                              className={`px-4 py-3 rounded-lg text-left text-sm font-medium border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                                active
                                  ? 'bg-[#19352F] text-[#F3EFE5] border-[#19352F]'
                                  : 'bg-[#F3EFE5]/80 text-[#292C29] border-[#19352F]/15 hover:border-[#2D5D53]/50'
                              }`}
                            >
                              <span className="truncate">{option}</span>
                              {active && <Check className="w-4 h-4 text-[#D4A359] shrink-0" />}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-3">
                    03 · Technical Baseline
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] mb-3 headline-balance">
                    Which technical skills do you already have?
                  </h1>
                  <p className="text-sm sm:text-base text-[#292C29]/75 mb-6">
                    Select everything you have built coursework or projects with, even at an
                    introductory level.
                  </p>

                  <div className="space-y-5 mb-6">
                    {SKILL_GROUPS.map((group) => (
                      <div key={group.category}>
                        <div
                          className="text-xs font-medium mb-2"
                          style={{ color: group.accent }}
                        >
                          {group.category}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((skill) => {
                            const selected = skills.includes(skill);
                            return (
                              <motion.button
                                key={skill}
                                type="button"
                                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                                onClick={() => toggleItem(skills, setSkills, skill)}
                                className={`px-3.5 py-2 rounded-md text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                  selected
                                    ? 'bg-[#2D5D53] text-[#F3EFE5] border-[#2D5D53]'
                                    : 'bg-[#F3EFE5] text-[#292C29] border-[#19352F]/18 hover:border-[#2D5D53]/55'
                                }`}
                              >
                                {skill}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Custom skill entry */}
                  <div className="pt-4 border-t border-[#19352F]/12">
                    <label
                      htmlFor="custom-skill-input"
                      className="block text-xs font-medium text-[#292C29]/70 mb-2"
                    >
                      Add another skill
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="custom-skill-input"
                        type="text"
                        value={customSkill}
                        onChange={(e) => setCustomSkill(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addCustomSkill();
                          }
                        }}
                        placeholder="e.g., Rust, TensorFlow, GraphQL, Kubernetes"
                        className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#F3EFE5] border border-[#19352F]/20 text-sm text-[#292C29] focus:border-[#2D5D53] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={addCustomSkill}
                        className="px-4 py-2.5 rounded-lg border border-[#19352F]/25 text-sm font-medium text-[#19352F] hover:bg-[#DCE2D4]/60 transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>

                    {skills.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-[#292C29]/60 mr-1">
                          Selected ({skills.length}):
                        </span>
                        {skills.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => toggleItem(skills, setSkills, s)}
                            title={`Remove ${s}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#DCE2D4]/80 text-xs font-medium text-[#19352F] hover:bg-[#C66B4F]/18 hover:text-[#873F4B] transition-colors cursor-pointer"
                          >
                            <span>{s}</span>
                            <X className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5D53] mb-3">
                    04 · Areas of Interest
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] mb-3 headline-balance">
                    What problems or domains genuinely interest you?
                  </h1>
                  <p className="text-sm sm:text-base text-[#292C29]/75 mb-6">
                    Pick up to four areas that excite you most—we use these to weigh career matches
                    and capstone projects.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                    {INTEREST_OPTIONS.map((interest) => {
                      const selected = interests.includes(interest);
                      return (
                        <motion.button
                          key={interest}
                          type="button"
                          whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                          onClick={() => toggleItem(interests, setInterests, interest)}
                          className={`px-4 py-3 rounded-lg text-left text-sm font-medium border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            selected
                              ? 'bg-[#2D5D53] text-[#F3EFE5] border-[#2D5D53]'
                              : 'bg-[#F3EFE5] text-[#292C29] border-[#19352F]/18 hover:border-[#2D5D53]/55'
                          }`}
                        >
                          <span className="truncate">{interest}</span>
                          {selected && <Check className="w-4 h-4 text-[#D4A359] shrink-0" />}
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-[#19352F]/12">
                    <label
                      htmlFor="custom-interest-input"
                      className="block text-xs font-medium text-[#292C29]/70 mb-2"
                    >
                      Add a custom domain (optional)
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="custom-interest-input"
                        type="text"
                        value={customInterest}
                        onChange={(e) => setCustomInterest(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addCustomInterest();
                          }
                        }}
                        placeholder="e.g., HealthTech, Robotics, FinTech"
                        className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#F3EFE5] border border-[#19352F]/20 text-sm text-[#292C29] focus:border-[#2D5D53] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={addCustomInterest}
                        className="px-4 py-2.5 rounded-lg border border-[#19352F]/25 text-sm font-medium text-[#19352F] hover:bg-[#DCE2D4]/60 transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-3">
                    05 · Career Direction
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] mb-3 headline-balance">
                    Do you already have a target role in mind?
                  </h1>
                  <p className="text-sm sm:text-base text-[#292C29]/75 mb-6">
                    Choose a preferred role below, type your own, or stay open to AI suggestions
                    based on your profile.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {TARGET_ROLE_OPTIONS.map((role) => {
                      const active = targetRole === role && customRole.trim() === '';
                      return (
                        <motion.button
                          key={role}
                          type="button"
                          whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                          onClick={() => {
                            setTargetRole(role);
                            setCustomRole('');
                          }}
                          className={`px-4 py-3 rounded-lg text-left text-sm font-medium border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#19352F] text-[#F3EFE5] border-[#19352F]'
                              : 'bg-[#F3EFE5] text-[#292C29] border-[#19352F]/18 hover:border-[#2D5D53]/55'
                          }`}
                        >
                          <span className="truncate">{role}</span>
                          {active && <Check className="w-4 h-4 text-[#D4A359] shrink-0" />}
                        </motion.button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="custom-role-input"
                      className="block text-xs font-medium text-[#292C29]/70 mb-2"
                    >
                      Or specify another target role
                    </label>
                    <input
                      id="custom-role-input"
                      type="text"
                      value={customRole}
                      onChange={(e) => setCustomRole(e.target.value)}
                      placeholder="e.g., Robotics Software Engineer, Quantitative Developer"
                      className="w-full px-4 py-3 rounded-lg bg-[#F3EFE5] border border-[#19352F]/20 text-sm text-[#292C29] focus:border-[#2D5D53] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 6 && (
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#873F4B] mb-3">
                    06 · Weekly Cadence
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] mb-3 headline-balance">
                    How many hours per week can you dedicate?
                  </h1>
                  <p className="text-sm sm:text-base text-[#292C29]/75 mb-8">
                    Be realistic about coursework or work commitments—we calibrate your 12-week
                    roadmap to fit your actual bandwidth.
                  </p>

                  <div className="p-6 rounded-xl bg-gradient-to-br from-[#F3EFE5] to-[#DCE2D4]/45 border border-[#19352F]/15 mb-6">
                    <div className="flex items-baseline justify-between mb-4">
                      <span className="text-sm font-medium text-[#292C29]/75">
                        Weekly commitment
                      </span>
                      <div className="font-serif text-4xl text-[#19352F] tabular-nums">
                        {hoursPerWeek} <span className="text-lg font-sans text-[#292C29]/65">hrs / week</span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={3}
                      max={30}
                      step={1}
                      value={hoursPerWeek}
                      onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                      aria-label="Available learning hours per week"
                      className="editorial-range mb-5"
                    />

                    <div className="flex flex-wrap gap-2">
                      {[5, 10, 15, 20].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setHoursPerWeek(preset)}
                          className={`px-3.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer tabular-nums ${
                            hoursPerWeek === preset
                              ? 'bg-[#C66B4F] text-[#FAF7F0] border-[#C66B4F]'
                              : 'bg-[#FAF7F0] text-[#292C29] border-[#19352F]/18 hover:border-[#C66B4F]/60'
                          }`}
                        >
                          {preset} hrs/wk
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm pt-4 border-t border-[#19352F]/10">
                    <div>
                      <div className="text-xs text-[#292C29]/60">Total 12-Week Capacity</div>
                      <div className="font-serif text-2xl text-[#2D5D53] tabular-nums mt-0.5">
                        {hoursPerWeek * 12} hours
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#292C29]/60">Recommended Pace</div>
                      <div className="font-medium text-[#19352F] mt-1">
                        {hoursPerWeek <= 6
                          ? 'Steady Academic Balance'
                          : hoursPerWeek <= 14
                          ? 'Focused Skill Acceleration'
                          : 'Intensive Portfolio Sprint'}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {validationError && (
                <p role="alert" className="mt-5 text-sm font-medium text-[#873F4B]">
                  {validationError}
                </p>
              )}

              {/* Step Footer Actions */}
              <div className="mt-9 pt-6 border-t border-[#19352F]/12 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#292C29]/80 hover:text-[#19352F] hover:bg-[#EAE4D5]/70 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{step === 1 ? 'Back to Home' : 'Previous'}</span>
                </button>

                <motion.button
                  type="button"
                  whileHover={reduceMotion ? undefined : { y: -1 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  onClick={goNext}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#19352F] text-[#F3EFE5] text-sm font-medium hover:bg-[#2D5D53] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {step === TOTAL_STEPS ? 'Generate My Career Plan' : 'Continue'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D4A359]" />
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
