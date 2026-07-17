import type { ComponentType } from 'react'

export type GameId = 'kleuren' | 'dieren' | 'cijfers' | 'sommen' | 'alfabet' | 'vormen'

export type ShapeKind = 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart'

export type GameVisual =
  | { kind: 'color'; value: string; accent?: string }
  | { kind: 'image'; src: string; fallback: string }
  | { kind: 'number'; value: number; object?: string }
  | { kind: 'letter'; value: string; example: string; emoji: string }
  | { kind: 'objects'; left: number; right: number; operator: '+' | '−'; object: string }
  | { kind: 'shape'; value: ShapeKind; color: string; shadow: string }

export interface LearningItem {
  id: string
  label: string
  speech?: string
  detail?: string
  visual: GameVisual
  audioSrc?: string
}

export interface QuizOption {
  id: string
  label: string
  visual: GameVisual
}

export interface QuizRound {
  id: string
  prompt: string
  speech: string
  audioSrc?: string
  options: QuizOption[]
  correctId: string
}

export interface VisualProps {
  visual: GameVisual
  compact?: boolean
}

export interface GameTheme {
  accent: string
  accentDark: string
  surface: string
  glow: string
}

export interface GameModule {
  id: GameId
  title: string
  shortTitle: string
  description: string
  emoji: string
  theme: GameTheme
  items: LearningItem[]
  createRounds: (count?: number, random?: () => number) => QuizRound[]
  VisualComponent?: ComponentType<VisualProps>
}

export interface GameManifestItem {
  id: GameId
  title: string
  description: string
  emoji: string
  theme: GameTheme
  load: () => Promise<{ default: GameModule }>
}
