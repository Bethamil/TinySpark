import type { GameId, GameManifestItem, GameModule } from '../types/game'

export const gameManifest: GameManifestItem[] = [
  {
    id: 'kleuren', title: 'Kleuren', description: 'Ontdek alle kleuren!', emoji: '🎨',
    theme: { accent: '#ff6b6b', accentDark: '#dd3f58', surface: '#fff0e7', glow: '#ffd166' },
    load: () => import('../features/colors/module'),
  },
  {
    id: 'dieren', title: 'Dieren', description: 'Wie maakt dat geluid?', emoji: '🦁',
    theme: { accent: '#ff9f43', accentDark: '#df6f19', surface: '#fff4cf', glow: '#ffe66d' },
    load: () => import('../features/animals/module'),
  },
  {
    id: 'cijfers', title: 'Cijfers', description: 'Tel mee van 1 tot 20!', emoji: '🔢',
    theme: { accent: '#4ecdc4', accentDark: '#168f91', surface: '#e4fff9', glow: '#9cffe5' },
    load: () => import('../features/numbers/module'),
  },
  {
    id: 'sommen', title: 'Sommetjes', description: 'Tel erbij en haal eraf!', emoji: '➕',
    theme: { accent: '#9b5de5', accentDark: '#7131bd', surface: '#f4eaff', glow: '#dfbfff' },
    load: () => import('../features/math/module'),
  },
  {
    id: 'alfabet', title: 'Alfabet', description: 'Speel met A tot Z!', emoji: '🔤',
    theme: { accent: '#f15bb5', accentDark: '#c8338e', surface: '#ffe8f5', glow: '#ffb4dc' },
    load: () => import('../features/alphabet/module'),
  },
  {
    id: 'vormen', title: 'Vormen', description: 'Ontdek cirkels, sterren en meer!', emoji: '🔷',
    theme: { accent: '#6a8cff', accentDark: '#3f5ec4', surface: '#eef1ff', glow: '#c7d1ff' },
    load: () => import('../features/shapes/module'),
  },
]

const gameCache = new Map<GameId, Promise<GameModule>>()

export function getGameManifestItem(id: string | undefined): GameManifestItem | undefined {
  return gameManifest.find((game) => game.id === id)
}

export function loadGame(id: GameId): Promise<GameModule> {
  const cached = gameCache.get(id)
  if (cached) return cached
  const manifestItem = gameManifest.find((game) => game.id === id)
  if (!manifestItem) return Promise.reject(new Error(`Onbekend spel: ${id}`))
  const promise = manifestItem.load().then((module) => module.default)
  gameCache.set(id, promise)
  return promise
}

export function preloadGame(id: GameId): void {
  void loadGame(id)
}
