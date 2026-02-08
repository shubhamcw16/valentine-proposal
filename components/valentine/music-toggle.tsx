"use client"

import { useEffect, useRef, useState, useCallback } from "react"

export function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const notes = [
    261.63, 329.63, 392.0, 523.25, // C4, E4, G4, C5
    293.66, 349.23, 440.0, 587.33, // D4, F4, A4, D5
    329.63, 392.0, 493.88, 659.25, // E4, G4, B4, E5
    261.63, 349.23, 440.0, 523.25, // C4, F4, A4, C5
  ]

  const playNote = useCallback((ctx: AudioContext, gain: GainNode, freq: number, time: number) => {
    const osc = ctx.createOscillator()
    const noteGain = ctx.createGain()

    osc.type = "sine"
    osc.frequency.setValueAtTime(freq, time)

    noteGain.gain.setValueAtTime(0, time)
    noteGain.gain.linearRampToValueAtTime(0.08, time + 0.1)
    noteGain.gain.exponentialRampToValueAtTime(0.001, time + 2.5)

    osc.connect(noteGain)
    noteGain.connect(gain)

    osc.start(time)
    osc.stop(time + 2.5)
  }, [])

  const startMelody = useCallback(() => {
    if (audioContextRef.current) return

    const ctx = new AudioContext()
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.5, ctx.currentTime)
    gain.connect(ctx.destination)

    audioContextRef.current = ctx
    gainNodeRef.current = gain

    let noteIndex = 0

    const playChord = () => {
      if (!audioContextRef.current) return
      const now = audioContextRef.current.currentTime

      // Play a soft chord (root + one harmonic)
      const root = notes[noteIndex % notes.length]
      playNote(audioContextRef.current, gain, root, now)
      playNote(audioContextRef.current, gain, root * 1.5, now + 0.05) // soft fifth

      noteIndex++
    }

    playChord()
    intervalRef.current = setInterval(playChord, 2800)
  }, [notes, playNote])

  const stopMelody = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.linearRampToValueAtTime(
        0,
        audioContextRef.current.currentTime + 0.5
      )
    }
    setTimeout(() => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
        audioContextRef.current = null
        gainNodeRef.current = null
      }
    }, 600)
  }, [])

  // Auto-play on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true)
        setIsPlaying(true)
        startMelody()
      }
    }

    window.addEventListener("click", handleFirstInteraction, { once: true })
    window.addEventListener("touchstart", handleFirstInteraction, { once: true })
    window.addEventListener("scroll", handleFirstInteraction, { once: true })

    return () => {
      window.removeEventListener("click", handleFirstInteraction)
      window.removeEventListener("touchstart", handleFirstInteraction)
      window.removeEventListener("scroll", handleFirstInteraction)
    }
  }, [hasInteracted, startMelody])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopMelody()
    }
  }, [stopMelody])

  const toggle = () => {
    if (isPlaying) {
      stopMelody()
      setIsPlaying(false)
    } else {
      startMelody()
      setIsPlaying(true)
    }
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        if (!hasInteracted) {
          setHasInteracted(true)
        }
        toggle()
      }}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full bg-card/80 px-4 py-2 text-sm font-medium text-foreground shadow-lg backdrop-blur-sm border border-border transition-all duration-300 hover:bg-card hover:shadow-xl"
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
    >
      {isPlaying ? (
        <span className="flex items-center gap-2">
          <MusicBarsAnimated />
          <span className="sr-only sm:not-sr-only">Music On</span>
        </span>
      ) : (
        <span className="flex items-center gap-2">
          <MusicOff />
          <span className="sr-only sm:not-sr-only">Music Off</span>
        </span>
      )}
    </button>
  )
}

function MusicBarsAnimated() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className="text-primary"
      aria-hidden="true"
    >
      <rect x="2" y="8" width="2" height="6" rx="1" fill="currentColor">
        <animate
          attributeName="height"
          values="6;10;6"
          dur="0.8s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="y"
          values="8;6;8"
          dur="0.8s"
          repeatCount="indefinite"
        />
      </rect>
      <rect x="6" y="5" width="2" height="10" rx="1" fill="currentColor">
        <animate
          attributeName="height"
          values="10;4;10"
          dur="0.6s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="y"
          values="5;9;5"
          dur="0.6s"
          repeatCount="indefinite"
        />
      </rect>
      <rect x="10" y="6" width="2" height="8" rx="1" fill="currentColor">
        <animate
          attributeName="height"
          values="8;12;8"
          dur="0.7s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="y"
          values="6;4;6"
          dur="0.7s"
          repeatCount="indefinite"
        />
      </rect>
      <rect x="14" y="7" width="2" height="7" rx="1" fill="currentColor">
        <animate
          attributeName="height"
          values="7;3;7"
          dur="0.9s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="y"
          values="7;10;7"
          dur="0.9s"
          repeatCount="indefinite"
        />
      </rect>
    </svg>
  )
}

function MusicOff() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-muted-foreground"
      aria-hidden="true"
    >
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}
