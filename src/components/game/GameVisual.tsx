import { useState } from 'react'
import type { GameVisual as GameVisualType, ShapeKind, VisualProps } from '../../types/game'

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

function ShapePiece({ shape, fill }: { shape: ShapeKind; fill: string }) {
  if (shape === 'circle') return <circle cx="100" cy="96" r="62" fill={fill} />
  if (shape === 'square') return <rect x="40" y="36" width="120" height="120" rx="13" fill={fill} />
  if (shape === 'triangle') return <path d="M100 27 171 158H29Z" fill={fill} strokeLinejoin="round" />
  if (shape === 'rectangle') return <rect x="24" y="55" width="152" height="86" rx="13" fill={fill} />
  if (shape === 'star') return <path d="m100 21 22 45 50 7-36 35 8 50-44-23-44 23 8-50-36-35 50-7Z" fill={fill} strokeLinejoin="round" />
  return <path d="M100 159C79 142 35 113 35 72c0-25 30-40 50-20l15 15 15-15c20-20 50-5 50 20 0 41-44 70-65 87Z" fill={fill} />
}

function ShapeVisual({ visual, compact }: { visual: Extract<GameVisualType, { kind: 'shape' }>; compact?: boolean }) {
  return (
    <div
      className="relative grid h-full w-full place-items-center overflow-hidden rounded-[inherit]"
      style={{ background: `radial-gradient(circle at 18% 22%, ${visual.color}24 0 7%, transparent 8%), radial-gradient(circle at 82% 78%, ${visual.color}1f 0 6%, transparent 7%), #fffdf8` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className={compact ? 'h-24 w-24 sm:h-32 sm:w-32' : 'h-36 w-36 sm:h-44 sm:w-44'}>
        <g transform="translate(0 10)"><ShapePiece shape={visual.value} fill={visual.shadow} /></g>
        <ShapePiece shape={visual.value} fill={visual.color} />
        <ellipse cx="76" cy="58" rx="20" ry="9" fill="white" opacity=".42" transform="rotate(-25 76 58)" />
      </svg>
      <span className="absolute right-[12%] top-[12%] h-3 w-3 rounded-full bg-white shadow-sm" />
    </div>
  )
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
  if (visual.kind === 'shape') return <ShapeVisual visual={visual} compact={compact} />
  return <MathVisual visual={visual} compact={compact} />
}
