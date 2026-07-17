import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { scoreToStars } from '../lib/quiz'
import { initialProgress, readProgress, writeProgress } from '../lib/storage'
import type { GameId } from '../types/game'
import type { AppSettings, ProgressState } from '../types/progress'

interface ProgressContextValue {
  progress: ProgressState
  recordScore: (gameId: GameId, score: number) => void
  updateSettings: (settings: Partial<AppSettings>) => void
  resetProgress: () => void
  totalStars: number
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => {
    if (typeof window === 'undefined') return initialProgress
    return readProgress()
  })

  useEffect(() => writeProgress(progress), [progress])

  const value = useMemo<ProgressContextValue>(() => ({
    progress,
    recordScore: (gameId, score) => {
      setProgress((current) => {
        const previous = current.games[gameId] ?? { bestScore: 0, stars: 0, plays: 0 }
        const bestScore = Math.max(previous.bestScore, score)
        return {
          ...current,
          games: {
            ...current.games,
            [gameId]: {
              bestScore,
              stars: scoreToStars(bestScore),
              plays: previous.plays + 1,
            },
          },
        }
      })
    },
    updateSettings: (settings) => {
      setProgress((current) => ({
        ...current,
        settings: { ...current.settings, ...settings },
      }))
    },
    resetProgress: () => {
      setProgress((current) => ({ ...initialProgress, settings: current.settings }))
    },
    totalStars: Object.values(progress.games).reduce((sum, game) => sum + (game?.stars ?? 0), 0),
  }), [progress])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress moet binnen ProgressProvider worden gebruikt')
  return context
}
