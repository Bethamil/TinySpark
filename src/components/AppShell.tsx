import { Link, Outlet, useLocation } from 'react-router-dom'
import { stopAudio } from '../lib/audio'
import { useProgress } from '../state/ProgressContext'
import { SkyBackground } from './SkyBackground'

export function AppShell() {
  const location = useLocation()
  const { progress, totalStars, updateSettings } = useProgress()
  const isHome = location.pathname === '/'

  function toggleSound() {
    const soundEnabled = !progress.settings.soundEnabled
    if (!soundEnabled) stopAudio()
    updateSettings({ soundEnabled })
  }

  return (
    <div className="relative min-h-dvh text-ink">
      <SkyBackground />
      <header className="sticky top-0 z-40 px-[max(1rem,env(safe-area-inset-left))] pt-[max(.75rem,env(safe-area-inset-top))]">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-[1.65rem] border-3 border-white/80 bg-white/75 px-3 py-2 shadow-cloud backdrop-blur-xl sm:px-5">
          <Link to="/" className="focus-ring flex min-h-16 items-center gap-2 rounded-2xl px-2" aria-label="Naar de TinySpark startpagina">
            <span className="grid h-12 w-12 rotate-[-7deg] place-items-center rounded-[1.1rem] bg-sun text-3xl shadow-toy-sm">⭐</span>
            <span className="font-display text-2xl font-bold tracking-tight text-sky-deep sm:text-3xl">TinySpark</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="hidden min-h-12 items-center gap-1 rounded-2xl bg-sun-soft px-4 font-display text-lg text-amber-800 sm:flex" aria-label={`${totalStars} sterren verdiend`}>
              <span>⭐</span><span>{totalStars}</span>
            </div>
            <button type="button" className="round-control focus-ring" onClick={toggleSound} aria-label={progress.settings.soundEnabled ? 'Geluid uitzetten' : 'Geluid aanzetten'}>
              {progress.settings.soundEnabled ? '🔊' : '🔇'}
            </button>
            <Link to="/instellingen" className="round-control focus-ring" aria-label="Instellingen">⚙️</Link>
          </div>
        </div>
      </header>
      <main className={`mx-auto w-full max-w-6xl px-4 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6 ${isHome ? 'pt-5' : 'pt-4'}`}>
        <Outlet />
      </main>
    </div>
  )
}
