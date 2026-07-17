import { motion } from 'motion/react'

interface StarMascotProps {
  mood?: 'happy' | 'thinking' | 'celebrate'
  size?: 'small' | 'large'
  reducedMotion?: boolean
}

export function StarMascot({ mood = 'happy', size = 'large', reducedMotion = false }: StarMascotProps) {
  const mouth = mood === 'thinking' ? 'M42 61 Q50 57 58 61' : 'M39 59 Q50 70 61 59'
  return (
    <motion.div
      className={size === 'large' ? 'h-34 w-34 sm:h-42 sm:w-42' : 'h-16 w-16'}
      animate={reducedMotion ? undefined : { y: [0, -8, 0], rotate: [-2, 2, -2] }}
      transition={{ repeat: Infinity, duration: mood === 'celebrate' ? 1.1 : 3.4, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_10px_2px_rgba(130,83,24,.18)]">
        <defs>
          <linearGradient id="star-fill" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fff27a" />
            <stop offset="1" stopColor="#ffb72b" />
          </linearGradient>
        </defs>
        <path d="M50 5 62 34 94 36 69 57 77 89 50 72 23 89 31 57 6 36 38 34Z" fill="url(#star-fill)" stroke="#f29d22" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="37" cy="48" rx="4" ry="6" fill="#553a45" />
        <ellipse cx="63" cy="48" rx="4" ry="6" fill="#553a45" />
        <circle cx="24" cy="58" r="6" fill="#ff8b7b" opacity=".65" />
        <circle cx="76" cy="58" r="6" fill="#ff8b7b" opacity=".65" />
        <path d={mouth} fill="none" stroke="#553a45" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </motion.div>
  )
}
