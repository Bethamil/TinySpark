interface ProgressStarsProps {
  current: number
  total: number
  score: number
}

export function ProgressStars({ current, total, score }: ProgressStarsProps) {
  return (
    <div className="flex items-center justify-between gap-3" aria-label={`Vraag ${current} van ${total}, ${score} goed`}>
      <div className="flex flex-1 gap-2">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={`h-3 flex-1 rounded-full border-2 border-white/80 shadow-sm transition-colors ${index < current ? 'bg-mint' : 'bg-white/55'}`} />
        ))}
      </div>
      <span className="rounded-2xl bg-white/85 px-3 py-2 font-display text-lg text-amber-700 shadow-sm">⭐ {score}</span>
    </div>
  )
}
