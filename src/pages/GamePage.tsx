import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { GameShell } from '../components/game/GameShell'
import { StarMascot } from '../components/StarMascot'
import { getGameManifestItem, loadGame } from '../data/gameManifest'
import type { GameModule } from '../types/game'

export function GamePage() {
  const { gameId } = useParams()
  const manifestItem = getGameManifestItem(gameId)
  const [loaded, setLoaded] = useState<{ id: string; game?: GameModule; failed?: boolean }>()

  useEffect(() => {
    let active = true
    if (!manifestItem) return
    void loadGame(manifestItem.id)
      .then((game) => { if (active) setLoaded({ id: manifestItem.id, game }) })
      .catch(() => { if (active) setLoaded({ id: manifestItem.id, failed: true }) })
    return () => { active = false }
  }, [manifestItem])

  if (!manifestItem || (loaded?.id === manifestItem.id && loaded.failed)) {
    return <NotFoundGame />
  }
  if (loaded?.id !== manifestItem.id || !loaded.game) {
    return (
      <div className="grid min-h-[55vh] place-items-center text-center">
        <div><StarMascot size="small" /><p className="mt-3 font-display text-2xl font-bold text-sky-deep">Spelletje laden…</p></div>
      </div>
    )
  }
  return <GameShell game={loaded.game} />
}

function NotFoundGame() {
  return (
    <div className="mx-auto mt-16 max-w-xl rounded-[2.5rem] border-4 border-white bg-white/80 p-8 text-center shadow-cloud">
      <div className="text-7xl">🪁</div>
      <h1 className="mt-4 font-display text-4xl font-bold text-sky-deep">Oeps, weggewaaid!</h1>
      <p className="mt-2 font-bold text-ink/65">Dit spelletje konden we niet vinden.</p>
      <Link to="/" className="primary-button focus-ring mt-6 inline-flex">Terug naar de spellen</Link>
    </div>
  )
}
