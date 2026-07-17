import { motion } from 'motion/react'
import { scoreToStars } from '../../lib/quiz'
import { StarMascot } from '../StarMascot'

interface CelebrationOverlayProps {
  score: number
  reducedMotion: boolean
  onAgain: () => void
  onLearn: () => void
}

const confetti = ['#ff6b6b', '#ffd166', '#4ecdc4', '#6a8cff', '#f15bb5', '#ffffff']

export function CelebrationOverlay({ score, reducedMotion, onAgain, onLearn }: CelebrationOverlayProps) {
  const stars = scoreToStars(score)
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-sky-deep/35 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="dialog" aria-modal="true" aria-labelledby="celebration-title">
      {!reducedMotion ? Array.from({ length: 30 }, (_, index) => (
        <motion.i
          key={index}
          className="absolute top-[-5%] h-4 w-2 rounded-sm"
          style={{ left: `${3 + (index * 3.2) % 94}%`, backgroundColor: confetti[index % confetti.length] }}
          animate={{ y: '110vh', rotate: 540, x: index % 2 ? 60 : -60 }}
          transition={{ duration: 2.3 + (index % 4) * 0.3, repeat: Infinity, delay: (index % 8) * 0.12 }}
        />
      )) : null}
      <motion.div className="relative w-full max-w-xl rounded-[2.5rem] border-5 border-white bg-[linear-gradient(160deg,#fffdf1,#fff4c5)] p-6 text-center shadow-[0_24px_0_rgba(50,115,155,.22)] sm:p-9" initial={reducedMotion ? false : { scale: 0.7, y: 40, rotate: -3 }} animate={{ scale: 1, y: 0, rotate: 0 }} transition={{ type: 'spring', bounce: 0.45 }}>
        <div className="mx-auto -mt-20 flex justify-center"><StarMascot mood="celebrate" reducedMotion={reducedMotion} /></div>
        <h2 id="celebration-title" className="font-display text-4xl font-bold text-sky-deep sm:text-5xl">Knap gedaan!</h2>
        <p className="mt-2 text-xl font-extrabold text-ink/70">Je had {score} van de 5 goed.</p>
        <div className="my-5 flex justify-center gap-2 text-5xl" aria-label={`${stars} sterren`}>
          {[1, 2, 3].map((star) => <span key={star} className={star <= stars ? 'drop-shadow-md' : 'grayscale opacity-25'}>⭐</span>)}
        </div>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" className="primary-button focus-ring" onClick={onAgain}>Nog een keer 🔁</button>
          <button type="button" className="secondary-button focus-ring" onClick={onLearn}>Verder leren</button>
        </div>
      </motion.div>
    </motion.div>
  )
}
