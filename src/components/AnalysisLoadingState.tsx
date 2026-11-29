import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AnalysisLoadingStateProps {
  title: string;
  stages: string[];
}

export function AnalysisLoadingState({ title, stages }: AnalysisLoadingStateProps) {
  const reduceMotion = useReducedMotion();
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (stages.length <= 1) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % stages.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [stages]);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-gradient-to-br from-[#FAF7F0] via-[#FAF7F0] to-[#DCE2D4]/45 border border-[#19352F]/14 rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto my-8"
    >
      <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C66B4F] mb-3">
        Preparing Your Plan
      </p>
      <h2 className="font-serif text-3xl text-[#19352F] mb-3">{title}</h2>
      <p className="text-sm text-[#292C29]/75 mb-7 min-h-[20px]">
        {stages[stageIndex]}
      </p>

      {/* Multi-tone editorial progress track */}
      <div className="w-full h-1.5 rounded-full bg-[#19352F]/10 overflow-hidden mb-8">
        <motion.div
          className="h-full bg-gradient-to-r from-[#2D5D53] via-[#D4A359] to-[#C66B4F] rounded-full"
          initial={reduceMotion ? { width: '65%' } : { x: '-100%', width: '48%' }}
          animate={reduceMotion ? { width: '65%' } : { x: ['-100%', '230%'] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 1.5, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
          }
        />
      </div>

      <div className="space-y-3">
        {[
          { w: 'w-48', bar: 'bg-[#2D5D53]/25' },
          { w: 'w-56', bar: 'bg-[#D4A359]/35' },
          { w: 'w-40', bar: 'bg-[#C66B4F]/25' },
        ].map((row, i) => (
          <motion.div
            key={i}
            animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 1.8, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }
            }
            className="h-14 rounded-xl border border-[#19352F]/10 bg-[#F3EFE5]/80 px-5 flex items-center justify-between"
          >
            <div className={`h-3 ${row.w} rounded bg-[#19352F]/12`} />
            <div className={`h-3 w-20 rounded ${row.bar}`} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
