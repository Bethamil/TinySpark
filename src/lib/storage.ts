import type { ProgressState } from '../types/progress'

export const STORAGE_KEY = 'tinyspark:v1'

export const initialProgress: ProgressState = {
  version: 1,
  games: {},
  settings: { soundEnabled: true, reducedMotion: false },
}

export function readProgress(storage: Pick<Storage, 'getItem'> = localStorage): ProgressState {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(STORAGE_KEY) ?? 'null')
    if (!isProgressState(parsed)) return initialProgress
    return parsed
  } catch {
    return initialProgress
  }
}

export function writeProgress(
  state: ProgressState,
  storage: Pick<Storage, 'setItem'> = localStorage,
): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // De app blijft werken als privé-modus opslag blokkeert.
  }
}

function isProgressState(value: unknown): value is ProgressState {
  if (!value || typeof value !== 'object') return false
  const state = value as Partial<ProgressState>
  return (
    state.version === 1 &&
    !!state.games &&
    typeof state.games === 'object' &&
    !!state.settings &&
    typeof state.settings.soundEnabled === 'boolean' &&
    typeof state.settings.reducedMotion === 'boolean'
  )
}
