import { motion } from 'motion/react'
import { GameCard } from '../components/GameCard'
import { StarMascot } from '../components/StarMascot'
import { gameManifest } from '../data/gameManifest'
import { useProgress } from '../state/ProgressContext'

export function HomePage() {
  const { progress, totalStars } = useProgress()
  const reducedMotion = progress.settings.reducedMotion

  return (
    <>
      <section className="relative mb-7 overflow-hidden rounded-[2.75rem] border-4 border-white/80 bg-white/62 px-5 py-6 shadow-cloud backdrop-blur-md sm:px-10 sm:py-8">
        <div className="absolute -left-14 bottom-[-5.5rem] h-52 w-52 rounded-full bg-mint/35 blur-2xl" />
        <div className="absolute -right-12 -top-18 h-52 w-52 rounded-full bg-sun/45 blur-2xl" />
        <div className="relative flex flex-col-reverse items-center justify-between gap-2 sm:flex-row sm:text-left">
          <motion.div className="max-w-2xl text-center sm:text-left" initial={reducedMotion ? false : { opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-extrabold text-sky-deep shadow-sm">🌈 Jouw vrolijke speelwereld</span>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[.96] text-sky-deep sm:text-6xl lg:text-7xl">Hoi, kleine<br /><span className="text-pink-deep">ontdekker!</span></h1>
            <p className="mx-auto mt-4 max-w-xl text-lg font-extrabold leading-snug text-ink/65 sm:mx-0 sm:text-xl">Kies een spel, luister goed en verzamel glinsterende sterren.</p>
            <div className="mt-5 inline-flex min-h-14 items-center gap-2 rounded-2xl border-3 border-white bg-sun-soft px-5 font-display text-xl font-bold text-amber-800 shadow-toy-sm">
              <span className="text-2xl">⭐</span> {totalStars} sterren verzameld
            </div>
          </motion.div>
          <div className="relative shrink-0">
            <StarMascot reducedMotion={reducedMotion} />
            <span className="absolute -left-8 top-1 text-3xl animate-[sparkle_2s_ease-in-out_infinite]">✨</span>
            <span className="absolute -right-5 bottom-7 text-2xl animate-[sparkle_2.4s_ease-in-out_infinite_.3s]">✨</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="games-title">
        <div className="mb-4 flex items-end justify-between px-2">
          <div>
            <p className="font-extrabold text-sky-deep/65">Wat wil je ontdekken?</p>
            <h2 id="games-title" className="font-display text-3xl font-bold text-sky-deep sm:text-4xl">Kies een spelletje</h2>
          </div>
          <span className="hidden rounded-2xl bg-white/70 px-4 py-2 text-sm font-extrabold text-ink/55 shadow-sm sm:block">Tik maar! 👆</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          {gameManifest.map((game, index) => (
            <div key={game.id} className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <GameCard game={game} stars={progress.games[game.id]?.stars ?? 0} index={index} reducedMotion={reducedMotion} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
