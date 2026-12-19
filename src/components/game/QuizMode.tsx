import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, type ComponentType } from 'react'
import { playLearningAudio, speak } from '../../lib/audio'
import type { QuizRound, VisualProps } from '../../types/game'
import { AnswerGrid } from './AnswerGrid'
import { CelebrationOverlay } from './CelebrationOverlay'
import { ProgressStars } from './ProgressStars'

interface QuizModeProps {
  rounds: QuizRound[]
  soundEnabled: boolean
  reducedMotion: boolean
  onComplete: (score: number) => void
  onRestart: () => void
  onLearn: () => void
  VisualComponent?: ComponentType<VisualProps>
}

export function QuizMode({ rounds, soundEnabled, reducedMotion, onComplete, onRestart, onLearn, VisualComponent }: QuizModeProps) {
  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedId, setSelectedId] = useState<string>()
  const [missedThisRound, setMissedThisRound] = useState(false)
  const [locked, setLocked] = useState(false)
  const [finished, setFinished] = useState(false)
  const round = rounds[roundIndex]

  useEffect(() => {
    // GameShell starts the first question during the actual user gesture.
    if (roundIndex > 0 && round) void playLearningAudio(round.speech, round.audioSrc, soundEnabled)
  }, [round, roundIndex, soundEnabled])

  function handleAnswer(id: string) {
    if (locked || !round) return
    setSelectedId(id)
    if (id !== round.correctId) {
      setMissedThisRound(true)
      void speak('Bijna! Probeer nog eens.', soundEnabled)
      window.setTimeout(() => setSelectedId(undefined), reducedMotion ? 250 : 650)
      return
    }

    const nextScore = score + (missedThisRound ? 0 : 1)
    setScore(nextScore)
    setLocked(true)
    void speak('Ja, goed zo!', soundEnabled)
    window.setTimeout(() => {
      if (roundIndex === rounds.length - 1) {
        setFinished(true)
        onComplete(nextScore)
      } else {
        setRoundIndex((current) => current + 1)
        setSelectedId(undefined)
        setMissedThisRound(false)
        setLocked(false)
      }
    }, reducedMotion ? 300 : 850)
  }

  if (!round) return null

  return (
    <section className="mx-auto max-w-4xl" aria-labelledby="quiz-prompt">
      <ProgressStars current={roundIndex} total={rounds.length} score={score} />
      <AnimatePresence mode="wait">
        <motion.div key={round.id} initial={reducedMotion ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={reducedMotion ? undefined : { opacity: 0, x: -40 }} className="mt-5">
          <div className="relative rounded-[2.25rem] border-4 border-white/90 bg-white/78 p-5 text-center shadow-cloud backdrop-blur-lg sm:p-8">
            <button type="button" className="absolute top-3 right-3 grid h-16 w-16 place-items-center rounded-full bg-sky-soft text-2xl shadow-toy-sm focus-ring" onClick={() => void playLearningAudio(round.speech, round.audioSrc, soundEnabled)} aria-label="Vraag nog een keer horen">🔊</button>
            <span className="mb-1 block text-3xl" aria-hidden="true">✨</span>
            <h2 id="quiz-prompt" className="pr-10 font-display text-3xl font-bold text-sky-deep sm:pr-0 sm:text-5xl">{round.prompt}</h2>
          </div>
          <div className="mt-5">
            <AnswerGrid options={round.options} selectedId={selectedId} correctId={round.correctId} disabled={locked} reducedMotion={reducedMotion} onAnswer={handleAnswer} VisualComponent={VisualComponent} />
          </div>
        </motion.div>
      </AnimatePresence>
      {finished ? <CelebrationOverlay score={score} reducedMotion={reducedMotion} onAgain={onRestart} onLearn={onLearn} /> : null}
    </section>
  )
}
