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

      <svg className="sky-rainbow" viewBox="0 0 520 300" fill="none">
        <path d="M20 290a240 240 0 0 1 480 0" stroke="#f45f78" strokeWidth="24" />
        <path d="M44 290a216 216 0 0 1 432 0" stroke="#ffad42" strokeWidth="24" />
        <path d="M68 290a192 192 0 0 1 384 0" stroke="#ffe162" strokeWidth="24" />
        <path d="M92 290a168 168 0 0 1 336 0" stroke="#63cf85" strokeWidth="24" />
        <path d="M116 290a144 144 0 0 1 288 0" stroke="#56aef1" strokeWidth="24" />
        <path d="M140 290a120 120 0 0 1 240 0" stroke="#9b72df" strokeWidth="24" />
      </svg>

      <svg className="meadow" viewBox="0 0 1440 300" preserveAspectRatio="none">
        <path d="M0 158C170 82 330 93 483 151c162 61 315 37 452-19 167-69 329-72 505 8v160H0Z" fill="#81d774" />
        <path d="M0 222c182-73 343-62 499-5 151 54 303 42 449-6 177-58 338-48 492 18v71H0Z" fill="#50bb63" />
        <path d="M0 208c182-65 343-54 499 2 151 54 303 42 449-6 177-58 338-48 492 18" fill="none" stroke="#a6e990" strokeWidth="9" opacity=".58" />

        <g className="grass-tufts" fill="none" stroke="#2d9c50" strokeLinecap="round">
          <path d="M86 254q-2-30-18-46m20 46q8-36 28-50m-26 50q20-25 38-27" />
          <path d="M323 255q0-34-17-55m19 55q6-40 28-58m-26 58q19-25 38-29" />
          <path d="M716 262q-2-37-21-58m23 58q7-42 31-60m-29 60q21-28 41-31" />
          <path d="M1128 253q0-34-17-56m19 56q7-42 29-59m-27 59q19-26 38-29" />
          <path d="M1348 265q-2-33-20-52m22 52q6-38 28-55m-26 55q18-25 36-28" />
        </g>

        <g className="meadow-flowers">
          <path d="M205 250q4-32-2-56" stroke="#2d9c50" strokeWidth="5" strokeLinecap="round" />
          <circle cx="203" cy="190" r="7" fill="#ffd957" />
          <circle cx="191" cy="190" r="10" fill="#fff9f0" />
          <circle cx="215" cy="190" r="10" fill="#fff9f0" />
          <circle cx="203" cy="178" r="10" fill="#fff9f0" />
          <circle cx="203" cy="202" r="10" fill="#fff9f0" />

          <path d="M979 249q-3-31 3-52" stroke="#2d9c50" strokeWidth="5" strokeLinecap="round" />
          <circle cx="982" cy="193" r="7" fill="#ffda58" />
          <circle cx="970" cy="193" r="10" fill="#ff8cab" />
          <circle cx="994" cy="193" r="10" fill="#ff8cab" />
          <circle cx="982" cy="181" r="10" fill="#ff8cab" />
          <circle cx="982" cy="205" r="10" fill="#ff8cab" />
        </g>
      </svg>
    </div>
  )
}
