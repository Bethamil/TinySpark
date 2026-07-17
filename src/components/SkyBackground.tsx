import { useProgress } from '../state/ProgressContext'

export function SkyBackground() {
  const { progress } = useProgress()
  const still = progress.settings.reducedMotion ? 'animation-none' : ''

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[linear-gradient(180deg,#61c9ff_0%,#bceeff_47%,#f4fdff_100%)]" aria-hidden="true">
      <div className="absolute -top-22 -left-26 h-72 w-72 rounded-full bg-[#fff36b] opacity-90 blur-[1px] shadow-[0_0_80px_30px_rgba(255,240,76,.45)]" />
      <div className={`cloud cloud-one ${still}`}><i /><i /><i /></div>
      <div className={`cloud cloud-two ${still}`}><i /><i /><i /></div>
      <div className={`cloud cloud-three ${still}`}><i /><i /><i /></div>
      <div className="rainbow-arc absolute -right-28 top-[18%] h-64 w-64 rotate-12 rounded-full opacity-85 sm:h-88 sm:w-88" />
      <div className="absolute inset-x-0 bottom-0 h-[18%] bg-[radial-gradient(ellipse_at_50%_100%,#82d76f_0%,#5cc765_52%,transparent_53%)] opacity-75" />
      <div className="absolute bottom-[6%] left-[8%] text-4xl opacity-70">🌷</div>
      <div className="absolute right-[8%] bottom-[4%] text-5xl opacity-70">🌼</div>
    </div>
  )
}
