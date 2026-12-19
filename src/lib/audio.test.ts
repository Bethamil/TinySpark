import { playLearningAudio, speak, stopAudio } from './audio'

class MockUtterance extends EventTarget {
  lang = ''
  rate = 1
  pitch = 1
  voice: SpeechSynthesisVoice | null = null
  onstart: (() => void) | null = null
  onend: (() => void) | null = null
  onerror: ((event: Pick<SpeechSynthesisErrorEvent, 'error'>) => void) | null = null
  constructor(readonly text: string) { super() }
}

const voice = (name: string, localService: boolean, lang = 'nl-NL'): SpeechSynthesisVoice =>
  ({ name, localService, lang, default: false, voiceURI: name })

describe('browser speech', () => {
  const synth = {
    speak: vi.fn<(utterance: MockUtterance) => void>(),
    cancel: vi.fn(),
    getVoices: vi.fn<() => SpeechSynthesisVoice[]>(),
    speaking: false,
    pending: false,
  }
  const lastUtterance = () => synth.speak.mock.lastCall![0]
  const play = vi.fn<() => Promise<void>>()
  const pause = vi.fn()

  beforeEach(() => {
    vi.useFakeTimers()
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    synth.getVoices.mockReturnValue([])
    synth.speaking = synth.pending = false
    play.mockResolvedValue(undefined)
    vi.stubGlobal('SpeechSynthesisUtterance', MockUtterance)
    vi.stubGlobal('speechSynthesis', synth)
    vi.stubGlobal('Audio', class {
      currentTime = 0
      play = play
      pause = pause
    })
  })

  afterEach(() => {
    stopAudio()
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.resetAllMocks()
  })

  it('starts on the initiating tap with Dutch locale and no idle cancel', async () => {
    const done = playLearningAudio('Rood', undefined, true)
    expect(synth.cancel).not.toHaveBeenCalled()
    expect(lastUtterance()).toMatchObject({ text: 'Rood', lang: 'nl-NL', voice: null })
    lastUtterance().onend?.()
    await done
  })

  it('uses a local Dutch voice over a listed network voice and retries with the browser default', async () => {
    const remote = voice('online', false)
    const local = voice('lokaal', true)
    synth.getVoices.mockReturnValue([remote, local])
    const done = speak('Dit is een hond')
    expect(lastUtterance().voice).toBe(local)
    lastUtterance().onerror?.({ error: 'voice-unavailable' })
    await Promise.resolve()
    expect(synth.speak).toHaveBeenCalledTimes(2)
    expect(lastUtterance()).toMatchObject({ voice: null, lang: 'nl-NL' })
    lastUtterance().onend?.()
    await done
  })

  it('can retry with a newly available Dutch voice if the initial default fails', async () => {
    const done = speak('Tik op rood')
    const lateVoice = voice('lokaal', true)
    synth.getVoices.mockReturnValue([lateVoice])
    lastUtterance().onerror?.({ error: 'language-unavailable' })
    await Promise.resolve()
    expect(lastUtterance().voice).toBe(lateVoice)
    lastUtterance().onend?.()
    await done
  })

  it('plays the animal clip even if the speech engine never responds', async () => {
    const done = playLearningAudio('Dit is een hond', '/hond.mp3', true)
    await vi.advanceTimersByTimeAsync(3000)
    await done
    expect(play).toHaveBeenCalledTimes(1)
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('start-timeout'))
  })

  it('does not retry or play a stale clip when a newer tap replaces it', async () => {
    const dog = playLearningAudio('Dit is een hond', '/hond.mp3', true)
    const old = lastUtterance()
    synth.speaking = true
    const red = playLearningAudio('Rood', undefined, true)
    old.onerror?.({ error: 'interrupted' })
    lastUtterance().onend?.()
    await Promise.all([dog, red])
    expect(synth.cancel).toHaveBeenCalledTimes(1)
    expect(synth.speak).toHaveBeenCalledTimes(2)
    expect(play).not.toHaveBeenCalled()
  })

  it('respects the sound setting', async () => {
    await playLearningAudio('Dit is een hond', '/hond.mp3', false)
    expect(synth.speak).not.toHaveBeenCalled()
    expect(play).not.toHaveBeenCalled()
  })
})
