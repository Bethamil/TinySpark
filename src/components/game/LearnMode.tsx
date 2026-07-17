import { motion } from 'motion/react'
import type { ComponentType } from 'react'
import type { LearningItem, VisualProps } from '../../types/game'
import { GameVisual } from './GameVisual'

interface LearnModeProps {
  items: LearningItem[]
  reducedMotion: boolean
  onPlay: (item: LearningItem) => void
  onStartQuiz: () => void
  VisualComponent?: ComponentType<VisualProps>
}

export function LearnMode({ items, reducedMotion, onPlay, onStartQuiz, VisualComponent = GameVisual }: LearnModeProps) {
  return (
    <section aria-labelledby="learn-title">
      <div className="mb-4 text-center">
        <h2 id="learn-title" className="font-display text-3xl font-bold text-sky-deep sm:text-4xl">Tik, kijk en luister!</h2>
        <p className="mt-1 text-base font-bold text-sky-deep/75 sm:text-lg">Ontdek ze allemaal en doe daarna de quiz.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {items.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            className="learn-card focus-ring group"
            initial={reducedMotion ? false : { opacity: 0, y: 24, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : Math.min(index, 8) * 0.045 }}
            whileTap={reducedMotion ? undefined : { scale: 0.96, rotate: 0 }}
            onClick={() => onPlay(item)}
          >
            <span className="block h-32 overflow-hidden rounded-[1.6rem] bg-white/65 sm:h-44"><VisualComponent visual={item.visual} /></span>
            <span className="mt-2 block font-display text-xl font-bold text-ink sm:text-2xl">{item.label}</span>
            {item.detail ? <span className="block text-sm font-bold text-ink/60">{item.detail}</span> : null}
            <span className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-lg shadow-sm transition-transform group-hover:scale-110" aria-hidden="true">🔊</span>
          </motion.button>
        ))}
      </div>
      <div className="sticky bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 mt-6 flex justify-center">
        <button type="button" className="primary-button focus-ring" onClick={onStartQuiz}>Start de quiz <span aria-hidden="true">🚀</span></button>
      </div>
    </section>
  )
}
