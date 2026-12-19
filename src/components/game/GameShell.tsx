import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { playLearningAudio, stopAudio } from '../../lib/audio'
import { useProgress } from '../../state/ProgressContext'
import type { GameModule, LearningItem } from '../../types/game'
import { LearnMode } from './LearnMode'
import { QuizMode } from './QuizMode'

interface GameShellProps {
  game: GameModule
}

export function GameShell({ game }: GameShellProps) {
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn')
  const [roundKey, setRoundKey] = useState(0)
  const [rounds, setRounds] = useState(() => game.createRounds(5))
  const { progress, recordScore } = useProgress()
  const gameProgress = progress.games[game.id]
  const reducedMotion = progress.settings.reducedMotion

  function playItem(item: LearningItem) {
    void playLearningAudio(item.speech ?? item.label, item.audioSrc, progress.settings.soundEnabled)
  }

  function startLearning() {
    stopAudio()
    setMode('learn')
  }

  function startQuiz() {
    const nextRounds = game.createRounds(5)
    const first = nextRounds[0]
    if (first) void playLearningAudio(first.speech, first.audioSrc, progress.settings.soundEnabled)
    setRounds(nextRounds)
    setRoundKey((key) => key + 1)
    setMode('quiz')
  }

  return (
    <div style={{ '--game-accent': game.theme.accent, '--game-dark': game.theme.accentDark, '--game-surface': game.theme.surface, '--game-glow': game.theme.glow } as React.CSSProperties}>
      <section className="relative mb-5 overflow-hidden rounded-[2.5rem] border-4 border-white/85 bg-[var(--game-surface)] p-5 shadow-cloud sm:p-7">
        <div className="absolute -top-20 -right-12 h-48 w-48 rounded-full bg-[var(--game-glow)] opacity-65 blur-xl" />
        <div className="relative flex items-center gap-3 sm:gap-5">
          <Link to="/" className="round-control focus-ring shrink-0" aria-label="Terug naar alle spellen">←</Link>
          <motion.div className="grid h-18 w-18 shrink-0 place-items-center rounded-[1.5rem] border-3 border-white/80 bg-[var(--game-accent)] text-4xl shadow-toy-sm sm:h-22 sm:w-22 sm:text-5xl" animate={reducedMotion ? undefined : { rotate: [-3, 3, -3] }} transition={{ duration: 2.6, repeat: Infinity }} aria-hidden="true">{game.emoji}</motion.div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-[var(--game-dark)]">Spelen & leren</p>
            <h1 className="font-display text-3xl font-bold text-sky-deep sm:text-5xl">{game.title}</h1>
          </div>
          <div className="hidden rounded-2xl bg-white/75 px-4 py-3 text-center shadow-sm sm:block">
            <div className="text-2xl" aria-hidden="true">{'⭐'.repeat(gameProgress?.stars ?? 0) || '☆ ☆ ☆'}</div>
            <span className="text-xs font-extrabold uppercase tracking-wide text-ink/55">Beste score</span>
          </div>
        </div>
        <div className="relative mt-4 flex rounded-[1.4rem] bg-white/60 p-1.5" role="tablist" aria-label="Spelmodus">
          <button type="button" role="tab" aria-selected={mode === 'learn'} className={`mode-tab focus-ring ${mode === 'learn' ? 'mode-tab-active' : ''}`} onClick={startLearning}>👀 Ontdekken</button>
          <button type="button" role="tab" aria-selected={mode === 'quiz'} className={`mode-tab focus-ring ${mode === 'quiz' ? 'mode-tab-active' : ''}`} onClick={startQuiz}>🚀 Quiz</button>
        </div>
      </section>

      {mode === 'learn' ? (
        <LearnMode items={game.items} reducedMotion={reducedMotion} onPlay={playItem} onStartQuiz={startQuiz} VisualComponent={game.VisualComponent} />
      ) : (
        <QuizMode key={roundKey} rounds={rounds} soundEnabled={progress.settings.soundEnabled} reducedMotion={reducedMotion} onComplete={(score) => recordScore(game.id, score)} onRestart={startQuiz} onLearn={startLearning} VisualComponent={game.VisualComponent} />
      )}
    </div>
  )
}
