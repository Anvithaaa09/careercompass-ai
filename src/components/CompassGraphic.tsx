import { motion, useReducedMotion } from 'motion/react';

export function CompassGraphic() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative w-full h-full min-h-[340px] lg:min-h-[460px] flex items-center justify-center bg-gradient-to-br from-[#EAE4D5]/90 via-[#DCE2D4]/65 to-[#FAF7F0] border border-[#19352F]/14 rounded-2xl overflow-hidden p-6 sm:p-10"
      aria-hidden="true"
    >
      {/* Subtle tonal corner glows */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#D4A359]/18 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#C66B4F]/14 blur-2xl" />

      <svg
        viewBox="0 0 480 480"
        className="w-full max-w-[420px] h-auto relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="trajectoryGrad" x1="88" y1="352" x2="386" y2="106" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#19352F" />
            <stop offset="50%" stopColor="#2D5D53" />
            <stop offset="100%" stopColor="#C66B4F" />
          </linearGradient>
          <linearGradient id="bridgeGrad" x1="118" y1="156" x2="366" y2="334" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A359" />
            <stop offset="100%" stopColor="#873F4B" />
          </linearGradient>
        </defs>

        {/* Outer latitude & meridian frame */}
        <circle
          cx="240"
          cy="240"
          r="204"
          stroke="#2D5D53"
          strokeOpacity="0.2"
          strokeWidth="1.25"
        />

        {/* Slowly rotating dashed compass ring */}
        <motion.circle
          cx="240"
          cy="240"
          r="156"
          stroke="#19352F"
          strokeOpacity="0.22"
          strokeWidth="1.25"
          strokeDasharray="5 7"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 64, repeat: Infinity, ease: 'linear' }
          }
          style={{ transformOrigin: '240px 240px' }}
        />

        <motion.circle
          cx="240"
          cy="240"
          r="108"
          stroke="#D4A359"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 48, repeat: Infinity, ease: 'linear' }
          }
          style={{ transformOrigin: '240px 240px' }}
          strokeDasharray="18 10"
        />

        <circle
          cx="240"
          cy="240"
          r="56"
          stroke="#C66B4F"
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />

        {/* Cardinal axis lines */}
        <line x1="240" y1="20" x2="240" y2="460" stroke="#19352F" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="20" y1="240" x2="460" y2="240" stroke="#19352F" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="94" y1="94" x2="386" y2="386" stroke="#2D5D53" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="386" y1="94" x2="94" y2="386" stroke="#C66B4F" strokeOpacity="0.09" strokeWidth="1" />

        {/* Trajectory curve from foundation to mastery */}
        <motion.path
          d="M 88 352 C 138 308, 166 254, 240 240 C 304 228, 336 156, 386 106"
          stroke="url(#trajectoryGrad)"
          strokeWidth="2.75"
          strokeLinecap="round"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        />

        {/* Secondary skill-bridge curve */}
        <motion.path
          d="M 118 156 C 172 178, 198 228, 240 240 C 284 252, 330 282, 366 334"
          stroke="url(#bridgeGrad)"
          strokeOpacity="0.78"
          strokeWidth="1.75"
          strokeDasharray="5 5"
          strokeLinecap="round"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        />

        {/* Brass & Forest compass needle with gentle magnetic sway */}
        <motion.g
          initial={reduceMotion ? false : { rotate: -18, opacity: 0 }}
          animate={
            reduceMotion
              ? { rotate: 0, opacity: 1 }
              : { rotate: [0, 3.5, -2.5, 0], opacity: 1 }
          }
          transition={
            reduceMotion
              ? { duration: 0.2 }
              : {
                  opacity: { duration: 0.8 },
                  rotate: {
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }
          }
          style={{ transformOrigin: '240px 240px' }}
        >
          <polygon points="240,144 253,240 240,224 227,240" fill="#19352F" />
          <polygon points="240,336 253,240 240,256 227,240" fill="#D4A359" />
          <circle cx="240" cy="240" r="9" fill="#FAF7F0" stroke="#19352F" strokeWidth="2.5" />
          <circle cx="240" cy="240" r="3" fill="#C66B4F" />
        </motion.g>

        {/* Subtle ripple ring on Week 12 destination */}
        {!reduceMotion && (
          <motion.circle
            cx="386"
            cy="106"
            r="14"
            stroke="#C66B4F"
            strokeWidth="1.25"
            initial={{ scale: 0.7, opacity: 0.6 }}
            animate={{ scale: 1.45, opacity: 0 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            style={{ transformOrigin: '386px 106px' }}
          />
        )}

        {/* Milestone coordinate nodes */}
        <motion.circle
          cx="88"
          cy="352"
          r="5.5"
          fill="#2D5D53"
          stroke="#FAF7F0"
          strokeWidth="2"
          initial={reduceMotion ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, duration: 0.35 }}
        />
        <motion.circle
          cx="168"
          cy="276"
          r="5.5"
          fill="#AAB5A0"
          stroke="#19352F"
          strokeWidth="1.5"
          initial={reduceMotion ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.55, duration: 0.35 }}
        />
        <motion.circle
          cx="316"
          cy="188"
          r="6"
          fill="#D4A359"
          stroke="#19352F"
          strokeWidth="1.5"
          initial={reduceMotion ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.7, duration: 0.35 }}
        />
        <motion.circle
          cx="386"
          cy="106"
          r="7.5"
          fill="#C66B4F"
          stroke="#FAF7F0"
          strokeWidth="2.25"
          initial={reduceMotion ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.85, duration: 0.4 }}
        />

        {/* Cartographic labels */}
        <text
          x="240"
          y="36"
          textAnchor="middle"
          fill="#19352F"
          fillOpacity="0.65"
          fontSize="11"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="2"
        >
          DIRECTION
        </text>
        <text
          x="240"
          y="456"
          textAnchor="middle"
          fill="#2D5D53"
          fillOpacity="0.6"
          fontSize="11"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="2"
        >
          FOUNDATION
        </text>
        <text
          x="396"
          y="94"
          fill="#873F4B"
          fontSize="11"
          fontFamily="DM Sans, sans-serif"
          fontWeight="600"
        >
          Week 12
        </text>
        <text
          x="60"
          y="378"
          fill="#2D5D53"
          fontSize="11"
          fontFamily="DM Sans, sans-serif"
          fontWeight="600"
        >
          Week 01
        </text>
      </svg>
    </div>
  );
}
