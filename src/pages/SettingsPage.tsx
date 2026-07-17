import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { stopAudio } from '../lib/audio'
import { useProgress } from '../state/ProgressContext'

export function SettingsPage() {
  const { progress, updateSettings, resetProgress, totalStars } = useProgress()
  const [resetDone, setResetDone] = useState(false)
  const holdTimer = useRef<number | undefined>(undefined)

  function startReset() {
    setResetDone(false)
    holdTimer.current = window.setTimeout(() => {
      resetProgress()
      setResetDone(true)
    }, 1600)
  }

  function cancelReset() {
    if (holdTimer.current) window.clearTimeout(holdTimer.current)
  }

  function toggleSound() {
    const soundEnabled = !progress.settings.soundEnabled
    if (!soundEnabled) stopAudio()
    updateSettings({ soundEnabled })
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center gap-3">
        <Link to="/" className="round-control focus-ring" aria-label="Terug naar start">←</Link>
        <div><p className="font-bold text-sky-deep/65">Voor grote mensen</p><h1 className="font-display text-4xl font-bold text-sky-deep sm:text-5xl">Instellingen</h1></div>
      </div>
      <div className="space-y-4">
        <SettingRow icon={progress.settings.soundEnabled ? '🔊' : '🔇'} title="Geluid" description="Nederlandse uitspraak en diergeluiden.">
          <Switch checked={progress.settings.soundEnabled} onChange={toggleSound} label="Geluid" />
        </SettingRow>
        <SettingRow icon="🫧" title="Rustige animaties" description="Vermindert zweven, springen en confetti.">
          <Switch checked={progress.settings.reducedMotion} onChange={() => updateSettings({ reducedMotion: !progress.settings.reducedMotion })} label="Rustige animaties" />
        </SettingRow>
        <section className="settings-card">
          <span className="text-4xl" aria-hidden="true">📲</span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-2xl font-bold text-sky-deep">Op het iPad-beginscherm</h2>
            <ol className="mt-3 space-y-2 font-bold text-ink/65">
              <li><span className="step-number">1</span> Open TinySpark in Safari.</li>
              <li><span className="step-number">2</span> Tik op de deelknop <span aria-label="delen">⬆️</span>.</li>
              <li><span className="step-number">3</span> Kies ‘Zet op beginscherm’.</li>
            </ol>
          </div>
        </section>
        <section className="settings-card border-rose-200/80 bg-rose-50/85">
          <span className="text-4xl" aria-hidden="true">⭐</span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-2xl font-bold text-sky-deep">Voortgang</h2>
            <p className="mt-1 font-bold text-ink/60">Nu verzameld: {totalStars} sterren.</p>
            <button type="button" className="mt-4 min-h-14 rounded-2xl bg-rose-500 px-5 font-display text-lg font-bold text-white shadow-toy-sm focus-ring active:translate-y-1 active:shadow-none" onPointerDown={startReset} onPointerUp={cancelReset} onPointerLeave={cancelReset} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') startReset() }} onKeyUp={cancelReset}>
              {resetDone ? 'Voortgang gewist ✓' : 'Houd ingedrukt om te wissen'}
            </button>
          </div>
        </section>
      </div>
      <p className="mt-5 text-center text-sm font-bold text-sky-deep/55">TinySpark bewaart alles alleen op dit apparaat.</p>
    </div>
  )
}

function SettingRow({ icon, title, description, children }: { icon: string; title: string; description: string; children: React.ReactNode }) {
  return <section className="settings-card"><span className="text-4xl" aria-hidden="true">{icon}</span><div className="min-w-0 flex-1"><h2 className="font-display text-2xl font-bold text-sky-deep">{title}</h2><p className="mt-1 font-bold text-ink/60">{description}</p></div>{children}</section>
}

function Switch({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={`focus-ring relative h-14 w-24 shrink-0 rounded-full border-3 border-white p-1 shadow-inner transition-colors ${checked ? 'bg-mint-deep' : 'bg-slate-300'}`}><span className={`block h-10 w-10 rounded-full bg-white shadow-md transition-transform ${checked ? 'translate-x-10' : 'translate-x-0'}`} /></button>
}
