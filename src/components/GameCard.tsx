import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { preloadGame } from '../data/gameManifest'
import type { GameManifestItem } from '../types/game'

interface GameCardProps {
  game: GameManifestItem
  stars: number
  index: number
  reducedMotion: boolean
}

export function GameCard({ game, stars, index, reducedMotion }: GameCardProps) {
  return (
    <motion.article initial={reducedMotion ? false : { opacity: 0, y: 35, rotate: index % 2 === 0 ? -2 : 2 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 0.15 + index * 0.08, type: 'spring', stiffness: 180 }} whileHover={reducedMotion ? undefined : { y: -7, rotate: 0 }}>
      <Link
        to={`/spelen/${game.id}`}
        className="game-card focus-ring group"
        style={{ '--game-accent': game.theme.accent, '--game-dark': game.theme.accentDark, '--game-surface': game.theme.surface, '--game-glow': game.theme.glow } as React.CSSProperties}
        onPointerEnter={() => preloadGame(game.id)}
        onFocus={() => preloadGame(game.id)}
      >
        <span className="absolute -right-8 -top-8 h-30 w-30 rounded-full bg-[var(--game-glow)] opacity-70 transition-transform duration-500 group-hover:scale-125" />
        <span className="relative grid h-22 w-22 place-items-center rounded-[1.65rem] border-4 border-white/75 bg-[var(--game-accent)] text-5xl shadow-toy sm:h-26 sm:w-26 sm:text-6xl" aria-hidden="true">{game.emoji}</span>
        <span className="relative min-w-0 flex-1">
          <span className="block font-display text-2xl font-bold text-sky-deep sm:text-3xl">{game.title}</span>
          <span className="mt-1 block text-sm font-extrabold leading-snug text-ink/65 sm:text-base">{game.description}</span>
          <span className="mt-3 flex items-center gap-1 text-lg" aria-label={`${stars} sterren verdiend`}>
            {[1, 2, 3].map((star) => <span key={star} className={star <= stars ? '' : 'grayscale opacity-25'}>⭐</span>)}
          </span>
        </span>
        <span className="relative grid h-13 w-13 shrink-0 place-items-center self-end rounded-full bg-[var(--game-dark)] text-2xl text-white shadow-toy-sm transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
      </Link>
    </motion.article>
  )
}
