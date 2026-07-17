import { motion } from 'motion/react'
import type { ComponentType } from 'react'
import type { QuizOption, VisualProps } from '../../types/game'
import { GameVisual } from './GameVisual'

interface AnswerGridProps {
  options: QuizOption[]
  selectedId?: string
  correctId: string
  disabled: boolean
  reducedMotion: boolean
  onAnswer: (id: string) => void
  VisualComponent?: ComponentType<VisualProps>
}

export function AnswerGrid({ options, selectedId, correctId, disabled, reducedMotion, onAnswer, VisualComponent = GameVisual }: AnswerGridProps) {
  return (
    <div className="grid w-full grid-cols-3 gap-2.5 sm:gap-5" role="group" aria-label="Kies een antwoord">
      {options.map((option, index) => {
        const isCorrect = selectedId === option.id && option.id === correctId
        const isWrong = selectedId === option.id && option.id !== correctId
        return (
          <motion.button
            key={option.id}
            type="button"
            className={`focus-ring answer-card ${isCorrect ? 'answer-correct' : ''} ${isWrong ? 'answer-wrong' : ''}`}
            initial={reducedMotion ? false : { opacity: 0, y: 25, rotate: index === 1 ? 1 : index === 0 ? -2 : 2 }}
            animate={isWrong && !reducedMotion ? { x: [0, -8, 8, -5, 0] } : { opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : index * 0.08, duration: 0.35 }}
            disabled={disabled}
            onClick={() => onAnswer(option.id)}
            aria-label={option.label}
          >
            <div className="h-26 overflow-hidden rounded-[1.25rem] bg-white/65 sm:h-38"><VisualComponent visual={option.visual} compact /></div>
            <span className="line-clamp-1 px-1 font-display text-base font-semibold text-ink sm:text-xl">{option.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
