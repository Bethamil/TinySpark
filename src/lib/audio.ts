const DUTCH = 'nl-NL'
const START_TIMEOUT_MS = 2500

let activeAudio: HTMLAudioElement | null = null
let activeSpeech: { utterance: SpeechSynthesisUtterance; cancel: () => void } | null = null
let playbackId = 0

type SpeechResult = { error: string; started: boolean } | null

function getDutchVoice(synth: SpeechSynthesis, localOnly: boolean): SpeechSynthesisVoice | undefined {
  const dutch = synth.getVoices().filter((voice) =>
    /^nl(?:[-_]|$)/i.test(voice.lang) && (!localOnly || voice.localService),
  )
  return dutch.find((voice) => voice.localService && /^nl[-_]nl$/i.test(voice.lang))
    ?? dutch.find((voice) => voice.localService)
    ?? dutch.find((voice) => /^nl[-_]nl$/i.test(voice.lang))
    ?? dutch[0]
}

function cancelBrowserSpeech(synth: SpeechSynthesis): void {
  if (synth.speaking || synth.pending) synth.cancel()
}

export function stopAudio(): void {
  playbackId += 1
  if (activeSpeech) {
    activeSpeech.cancel()
    cancelBrowserSpeech(window.speechSynthesis)
  }
  if (activeAudio) {
    activeAudio.pause()
    activeAudio.currentTime = 0
    activeAudio = null
  }
}

function say(
  synth: SpeechSynthesis,
  text: string,
  voice?: SpeechSynthesisVoice,
): Promise<SpeechResult> {
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = voice?.lang.replaceAll('_', '-') ?? DUTCH
    utterance.rate = 0.82
    utterance.pitch = 1.12
    if (voice) utterance.voice = voice

    let started = false
    let timer: number
    function finish(error?: string) {
      window.clearTimeout(timer)
      utterance.onstart = utterance.onend = utterance.onerror = null
      if (activeSpeech?.utterance === utterance) activeSpeech = null
      resolve(error ? { error, started } : null)
    }
    function timeout(error: string) {
      finish(error)
      cancelBrowserSpeech(synth)
    }

    // Retain the utterance until its terminal event or watchdog fires.
    activeSpeech = { utterance, cancel: () => finish('canceled') }
    timer = window.setTimeout(() => timeout('start-timeout'), START_TIMEOUT_MS)
    utterance.onstart = () => {
      started = true
      window.clearTimeout(timer)
      timer = window.setTimeout(() => timeout('end-timeout'), Math.max(5000, text.length * 250))
    }
    utterance.onend = () => finish()
    utterance.onerror = (event) => finish(event.error || 'unknown')
    try {
      synth.speak(utterance)
    } catch (error) {
      finish(error instanceof Error ? error.name : 'speak-failed')
    }
  })
}

async function playSpeech(text: string, id: number): Promise<void> {
  if (!text.trim()) return
  const synth = window.speechSynthesis
  if (!synth || typeof SpeechSynthesisUtterance !== 'function') {
    console.warn('TinySpark: browser speech is unavailable')
    return
  }
  // An advertised network voice need not actually be reachable. Prefer a local
  // Dutch voice, otherwise let the browser resolve the Dutch language itself.
  const preferred = getDutchVoice(synth, true)
  let result = await say(synth, text, preferred)
  if (id !== playbackId || !result) return
  if (!result.started && !['canceled', 'interrupted', 'not-allowed'].includes(result.error)) {
    const fallback = preferred ? undefined : getDutchVoice(synth, false)
    if (preferred || fallback) result = await say(synth, text, fallback)
  }
  if (id === playbackId && result && !['canceled', 'interrupted'].includes(result.error)) {
    console.warn(`TinySpark: browser speech failed (${result.error})`)
  }
}

export function speak(text: string, enabled = true): Promise<void> {
  if (!enabled) return Promise.resolve()
  stopAudio()
  return playSpeech(text, playbackId)
}

async function playClip(src: string): Promise<void> {
  const audio = new Audio(src)
  activeAudio = audio
  audio.volume = 0.85
  try {
    await audio.play()
  } catch {
    if (activeAudio === audio) activeAudio = null
  }
}

export async function playLearningAudio(
  speech: string,
  clip: string | undefined,
  enabled: boolean,
): Promise<void> {
  stopAudio()
  if (!enabled) return
  const id = playbackId
  await playSpeech(speech, id)
  if (id === playbackId && clip) await playClip(clip)
}
