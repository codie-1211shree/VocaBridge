// Web Audio API sound synthesizer - zero external sound files required!
class SoundManager {
  constructor() {
    this.audioCtx = null
    this.soundEnabled = true
    this.voiceEnabled = true
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (AudioContext) {
        this.audioCtx = new AudioContext()
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume()
    }
    return this.audioCtx
  }

  // Bubble pop sound (pitch sweeps up quickly)
  playPop() {
    if (!this.soundEnabled) return
    try {
      const ctx = this.getAudioContext()
      if (!ctx) return
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      const now = ctx.currentTime
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.08)

      gain.gain.setValueAtTime(0.35, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.1)
    } catch (e) {
      console.warn('Audio play error', e)
    }
  }

  // Sparkling star chime for correct answers
  playStarChime() {
    if (!this.soundEnabled) return
    try {
      const ctx = this.getAudioContext()
      if (!ctx) return
      const notes = [523.25, 659.25, 783.99, 1046.50] // C5, E5, G5, C6
      const now = ctx.currentTime

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const startTime = now + idx * 0.08

        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, startTime)

        gain.gain.setValueAtTime(0.25, startTime)
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(startTime)
        osc.stop(startTime + 0.35)
      })
    } catch (e) {
      console.warn('Audio play error', e)
    }
  }

  // Fanfare celebration for winning or completing challenges
  playCheer() {
    if (!this.soundEnabled) return
    try {
      const ctx = this.getAudioContext()
      if (!ctx) return
      const chords = [
        { freqs: [523.25, 659.25], time: 0 },
        { freqs: [587.33, 739.99], time: 0.15 },
        { freqs: [659.25, 783.99], time: 0.3 },
        { freqs: [783.99, 1046.5], time: 0.45 },
        { freqs: [1046.5, 1318.51, 1567.98], time: 0.65, len: 0.6 }
      ]
      const now = ctx.currentTime

      chords.forEach((chord) => {
        const startTime = now + chord.time
        const duration = chord.len || 0.22
        chord.freqs.forEach((freq) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(freq, startTime)

          gain.gain.setValueAtTime(0.2, startTime)
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration)

          osc.connect(gain)
          gain.connect(ctx.destination)

          osc.start(startTime)
          osc.stop(startTime + duration + 0.05)
        })
      })
    } catch (e) {
      console.warn('Audio play error', e)
    }
  }

  // Cartoon bounce/boing sound
  playBoing() {
    if (!this.soundEnabled) return
    try {
      const ctx = this.getAudioContext()
      if (!ctx) return
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const now = ctx.currentTime

      osc.type = 'sine'
      osc.frequency.setValueAtTime(220, now)
      osc.frequency.linearRampToValueAtTime(440, now + 0.06)
      osc.frequency.linearRampToValueAtTime(190, now + 0.2)

      gain.gain.setValueAtTime(0.3, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.25)
    } catch (e) {
      console.warn('Audio play error', e)
    }
  }

  // Gentle tactile button click
  playClick() {
    if (!this.soundEnabled) return
    try {
      const ctx = this.getAudioContext()
      if (!ctx) return
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const now = ctx.currentTime

      osc.type = 'sine'
      osc.frequency.setValueAtTime(600, now)
      osc.frequency.exponentialRampToValueAtTime(250, now + 0.04)

      gain.gain.setValueAtTime(0.18, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.05)
    } catch (e) {
      console.warn('Audio play error', e)
    }
  }

  // Text to speech for kids who cannot read yet
  speakText(text) {
    if (!this.voiceEnabled) return
    if (!('speechSynthesis' in window)) return

    try {
      window.speechSynthesis.cancel() // Stop any previous speech
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.95 // slightly slower for children
      utterance.pitch = 1.25 // cheerful, friendlier pitch
      utterance.lang = 'en-US'
      window.speechSynthesis.speak(utterance)
    } catch (e) {
      console.warn('Speech synthesis error', e)
    }
  }

  stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }
}

export const sounds = new SoundManager()
