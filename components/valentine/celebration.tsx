"use client"

import { useEffect, useState } from "react"

interface ConfettiPiece {
  id: number
  left: number
  delay: number
  duration: number
  color: string
  size: number
  rotation: number
}

export function Celebration() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    const colors = [
      "hsl(265, 55%, 58%)",
      "hsl(265, 50%, 75%)",
      "hsl(290, 40%, 65%)",
      "hsl(260, 30%, 88%)",
      "hsl(280, 50%, 72%)",
    ]

    const pieces: ConfettiPiece[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 6 + Math.random() * 10,
      rotation: Math.random() * 360,
    }))
    setConfetti(pieces)
  }, [])

  return (
    <section className="relative z-10 px-6 py-20 flex flex-col items-center text-center min-h-screen justify-center overflow-hidden">
      {/* Confetti */}
      <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute top-0"
            style={{
              left: `${piece.left}%`,
              width: `${piece.size}px`,
              height: `${piece.size * 1.5}px`,
              backgroundColor: piece.color,
              borderRadius: piece.size > 12 ? "50%" : "2px",
              animation: `confetti-fall ${piece.duration}s ease-in ${piece.delay}s forwards`,
              transform: `rotate(${piece.rotation}deg)`,
            }}
          />
        ))}
      </div>

      <div className="animate-fade-in-up">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-24 h-24 text-primary mx-auto mb-8 animate-float"
          aria-hidden="true"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>

        <h2 className="font-sans text-5xl md:text-7xl font-bold text-primary mb-6 text-balance">
          You Made Me the Happiest!
        </h2>

        <p className="text-xl md:text-2xl text-foreground/80 max-w-lg mx-auto leading-relaxed mb-8">
          I can not wait to spend this Valentine's Day with you. Every moment
          with you is a gift, and I promise to make it unforgettable.
        </p>

        <div className="flex items-center justify-center gap-2 text-primary">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={`heart-${i}`}
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-8 h-8 animate-float"
              style={{ animationDelay: `${i * 0.3}s` }}
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  )
}
