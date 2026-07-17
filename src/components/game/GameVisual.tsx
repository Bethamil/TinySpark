import { useState } from 'react'
import type { GameVisual as GameVisualType, VisualProps } from '../../types/game'

const dotColors = ['#ff6b6b', '#ffd166', '#4ecdc4', '#6a8cff', '#f15bb5']

function NumberVisual({ value, object = '●', compact }: { value: number; object?: string; compact?: boolean }) {
  const visibleDots = Math.min(value, compact ? 10 : 20)
  return (
    <div className="flex h-full flex-col items-center justify-center gap-1">
      <span className={`${compact ? 'text-5xl' : 'text-7xl sm:text-8xl'} font-display font-bold leading-none text-sky-deep`}>{value}</span>
      <span className="flex max-w-38 flex-wrap justify-center gap-1" aria-hidden="true">
        {Array.from({ length: visibleDots }, (_, index) => (
          <span key={index} style={{ color: dotColors[index % dotColors.length] }} className="text-sm leading-none">{object}</span>
        ))}
      </span>
    </div>
  )
}

function MathVisual({ visual, compact }: { visual: Extract<GameVisualType, { kind: 'objects' }>; compact?: boolean }) {
  const iconClass = compact ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl'
  return (
    <div className="flex h-full items-center justify-center gap-2 sm:gap-4" aria-label={`${visual.left} ${visual.operator} ${visual.right}`}>
      <span className="flex max-w-28 flex-wrap justify-center gap-1">
        {Array.from({ length: visual.left }, (_, index) => <span className={iconClass} key={`l${index}`}>{visual.object}</span>)}
      </span>
      <span className="font-display text-4xl font-bold text-sky-deep">{visual.operator}</span>
      <span className="flex max-w-28 flex-wrap justify-center gap-1">
        {Array.from({ length: visual.right }, (_, index) => <span className={iconClass} key={`r${index}`}>{visual.object}</span>)}
      </span>
    </div>
  )
}

function ImageVisual({ src, fallback }: { src: string; fallback: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="text-7xl sm:text-8xl" role="img">{fallback}</span>
  return <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" onError={() => setFailed(true)} />
}

export function GameVisual({ visual, compact = false }: VisualProps) {
  if (visual.kind === 'color') {
    return (
      <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-[inherit]" style={{ backgroundColor: visual.accent ?? '#fff' }}>
        <div className={`${compact ? 'h-20 w-20' : 'h-34 w-34 sm:h-42 sm:w-42'} rounded-full border-5 border-white/75 shadow-[inset_-10px_-14px_18px_rgba(0,0,0,.12),inset_8px_8px_14px_rgba(255,255,255,.35),0_12px_0_rgba(0,0,0,.08)]`} style={{ backgroundColor: visual.value }} />
        <span className="absolute top-4 left-[27%] h-4 w-8 rotate-[-25deg] rounded-full bg-white/55" />
      </div>
    )
  }
  if (visual.kind === 'image') return <ImageVisual src={visual.src} fallback={visual.fallback} />
  if (visual.kind === 'number') return <NumberVisual value={visual.value} object={visual.object} compact={compact} />
  if (visual.kind === 'letter') {
    return (
      <div className="flex h-full items-center justify-center gap-3">
        <span className={`${compact ? 'text-5xl' : 'text-7xl sm:text-8xl'} font-display font-bold leading-none text-pink-deep`}>{visual.value}</span>
        <span className={compact ? 'text-4xl' : 'text-6xl sm:text-7xl'} role="img">{visual.emoji}</span>
      </div>
    )
  }
  return <MathVisual visual={visual} compact={compact} />
}
