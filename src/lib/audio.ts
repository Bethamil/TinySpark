let activeAudio: HTMLAudioElement | null = null

function getDutchVoice(): SpeechSynthesisVoice | undefined {
  if (!('speechSynthesis' in window)) return undefined
  const voices = window.speechSynthesis.getVoices()
  return voices.find((voice) => voice.lang.toLowerCase() === 'nl-nl')
    ?? voices.find((voice) => voice.lang.toLowerCase().startsWith('nl'))
}

export function stopAudio(): void {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  if (activeAudio) {
    activeAudio.pause()
    activeAudio.currentTime = 0
    activeAudio = null
  }
}

export function speak(text: string, enabled = true): Promise<void> {
  if (!enabled || !('speechSynthesis' in window)) return Promise.resolve()
  window.speechSynthesis.cancel()

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'nl-NL'
    utterance.rate = 0.82
    utterance.pitch = 1.12
    utterance.voice = getDutchVoice() ?? null
    utterance.onend = () => resolve()
    utterance.onerror = () => resolve()
    window.speechSynthesis.speak(utterance)
  })
}

export async function playClip(src: string | undefined, enabled = true): Promise<void> {
  if (!enabled || !src) return
  if (activeAudio) activeAudio.pause()
  const audio = new Audio(src)
  activeAudio = audio
  audio.volume = 0.85
  try {
    await audio.play()
  } catch {
    activeAudio = null
  }
}

export async function playLearningAudio(
  speech: string,
  clip: string | undefined,
  enabled: boolean,
): Promise<void> {
  stopAudio()
  await speak(speech, enabled)
  await playClip(clip, enabled)
}
