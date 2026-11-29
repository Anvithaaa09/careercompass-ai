import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Info, RefreshCw } from 'lucide-react';
import type {
  CareerRecommendation,
  SourceMetadata,
  StudentProfile,
} from '../types/career';

interface CareerExplorerViewProps {
  profile: StudentProfile;
  recommendations: CareerRecommendation[];
  selectedCareerId: string | null;
  recommendationsMeta: SourceMetadata | null;
  isRefreshing: boolean;
  onSelectCareer: (career: CareerRecommendation) => void;
  onRefreshRecommendations: () => void;
}

const ALIGNMENT_STYLE: Record<
  CareerRecommendation['alignmentLevel'],
  { labelColor: string; topBorder: string; rationaleBg: string }
> = {
  'Strong Fit': {
    labelColor: 'text-[#2D5D53]',
    topBorder: 'border-t-[#2D5D53]',
    rationaleBg: 'bg-[#DCE2D4]/45 border-[#2D5D53]/18',
  },
  Aligned: {
    labelColor: 'text-[#9E7332]',
    topBorder: 'border-t-[#D4A359]',
    rationaleBg: 'bg-[#F3EFE5] border-[#D4A359]/25',
  },
  'Growth Path': {
    labelColor: 'text-[#C66B4F]',
    topBorder: 'border-t-[#C66B4F]',
    rationaleBg: 'bg-[#F3EFE5] border-[#C66B4F]/25',
  },
};

export function CareerExplorerView({
  profile,
  recommendations,
  selectedCareerId,
  recommendationsMeta,
  isRefreshing,
  onSelectCareer,
  onRefreshRecommendations,
}: CareerExplorerViewProps) {
  const reduceMotion = useReducedMotion();
  const normalizedStudentSkills = profile.skills.map((s) => s.trim().toLowerCase());

  const hasSkillMatch = (reqSkill: string) => {
    const target = reqSkill.trim().toLowerCase();
    return normalizedStudentSkills.some(
      (s) => s === target || (s.length >= 2 && target.includes(s)) || (target.length >= 2 && s.includes(target))
    );
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
    >
      {/* Header */}
      <header className="pb-7 border-b border-[#19352F]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-2">
            Career Explorer
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#19352F] leading-tight">
            Recommended Paths for {profile.name.split(' ')[0]}
          </h1>
          <p className="text-sm text-[#292C29]/75 mt-2 max-w-2xl">
            Matched against your background in {profile.education}, existing skills (
            {profile.skills.slice(0, 4).join(', ')}
            {profile.skills.length > 4 ? ` +${profile.skills.length - 4} more` : ''}), and{' '}
            {profile.hoursPerWeek} hrs/week pace.
          </p>
        </div>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          onClick={onRefreshRecommendations}
          disabled={isRefreshing}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2D5D53]/30 bg-[#FAF7F0] text-sm font-medium text-[#19352F] hover:bg-[#DCE2D4]/60 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 text-[#2D5D53] ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Updating...' : 'Refresh Matches'}</span>
        </motion.button>
      </header>

      {/* Transparent Source Banner */}
      {recommendationsMeta && (
        <div
          className={`rounded-xl px-5 py-3.5 border text-sm flex items-start gap-3 ${
            recommendationsMeta.source === 'gemini'
              ? 'bg-[#DCE2D4]/40 border-[#2D5D53]/22 text-[#19352F]'
              : 'bg-[#EAE4D5]/80 border-[#D4A359]/50 text-[#292C29]'
          }`}
        >
          <Info className="w-4 h-4 text-[#C66B4F] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            {recommendationsMeta.source === 'gemini' ? (
              <span>
                Tailored via live <strong>Gemini AI</strong> analysis of your student profile.
              </span>
            ) : (
              <span>
                <strong>Curated Career-Skill Mapping Engine:</strong>{' '}
                {recommendationsMeta.notice ||
                  'Gemini API is currently unavailable, so these recommendations were computed directly from your profile inputs using predefined career-skill mappings.'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Career Cards */}
      <div className="grid grid-cols-1 gap-6">
        {recommendations.map((career, idx) => {
          const isSelected = career.id === selectedCareerId;
          const styleTokens = ALIGNMENT_STYLE[career.alignmentLevel] ?? ALIGNMENT_STYLE['Aligned'];

          return (
            <motion.article
              key={career.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-2xl border border-t-2 p-6 sm:p-8 transition-colors ${styleTokens.topBorder} ${
                isSelected
                  ? 'bg-[#FAF7F0] border-[#19352F]/40 shadow-[0_12px_30px_-18px_rgba(25,53,47,0.18)]'
                  : 'bg-[#FAF7F0]/80 border-[#19352F]/14 hover:border-[#2D5D53]/40'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-2">
                    <span className="tabular-nums text-[#292C29]/60">Option 0{idx + 1}</span>
                    <span aria-hidden="true" className="text-[#292C29]/40">·</span>
                    <span className={styleTokens.labelColor}>{career.alignmentLevel}</span>
                    {isSelected && (
                      <>
                        <span aria-hidden="true" className="text-[#292C29]/40">·</span>
                        <span className="text-[#19352F] font-semibold">Selected Path</span>
                      </>
                    )}
                  </div>

                  <h2 className="font-serif text-3xl text-[#19352F] mb-1.5">
                    {career.title}
                  </h2>
                  <p className="text-sm font-medium text-[#292C29]/65 mb-4">
                    {career.tagline}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#292C29]/85 mb-5">
                    {career.description}
                  </p>

                  {/* Why it matches */}
                  <div className={`p-4 rounded-xl border mb-5 ${styleTokens.rationaleBg}`}>
                    <div className="text-xs font-medium text-[#19352F] mb-1">
                      Why this fits your profile
                    </div>
                    <p className="text-sm leading-relaxed text-[#292C29]/80">
                      {career.matchReason}
                    </p>
                  </div>

                  {/* Essential Skills */}
                  <div>
                    <div className="text-xs font-medium text-[#292C29]/65 mb-2.5">
                      Essential Skills Required (checked skills match your current profile)
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {career.essentialSkills.map((skill) => {
                        const matched = hasSkillMatch(skill);
                        return (
                          <div
                            key={skill}
                            className={`px-3 py-2 rounded-lg border text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                              matched
                                ? 'bg-[#2D5D53]/12 border-[#2D5D53]/30 text-[#19352F]'
                                : 'bg-[#F3EFE5]/75 border-[#19352F]/12 text-[#292C29]/80'
                            }`}
                          >
                            <span className="truncate">{skill}</span>
                            {matched && <Check className="w-3.5 h-3.5 text-[#2D5D53] shrink-0" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Action Column */}
                <div className="lg:w-[230px] shrink-0 flex flex-col justify-between gap-5 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-[#19352F]/12">
                  <div className="space-y-4 text-xs">
                    <div>
                      <div className="text-[#292C29]/55 mb-1">Market Outlook</div>
                      <div className="text-[#292C29] leading-relaxed">
                        {career.growthOutlook}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#292C29]/55 mb-1">Common Titles</div>
                      <div className="text-[#292C29] leading-relaxed">
                        {career.typicalRoles.join(' · ')}
                      </div>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                    onClick={() => onSelectCareer(career)}
                    className={`group w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#DCE2D4] text-[#19352F] border border-[#2D5D53]/30 hover:bg-[#19352F] hover:text-[#F3EFE5]'
                        : 'bg-[#19352F] text-[#F3EFE5] hover:bg-[#2D5D53]'
                    }`}
                  >
                    <span>{isSelected ? 'View Skill Gap & Plan' : 'Select This Career'}</span>
                    <ArrowRight className="w-4 h-4 text-[#D4A359] transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.div>
  );
}
