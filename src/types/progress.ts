import type { GameId } from './game'

export interface GameProgress {
  bestScore: number
  stars: number
  plays: number
}

export interface AppSettings {
  soundEnabled: boolean
  reducedMotion: boolean
}

export interface ProgressState {
  version: 1
  games: Partial<Record<GameId, GameProgress>>
  settings: AppSettings
}
