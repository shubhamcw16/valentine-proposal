"use client"

import { useCallback, useEffect, useRef, useState } from "react"

interface TheQuestionProps {
  onYes: () => void
}

export function TheQuestion({ onYes }: TheQuestionProps) {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [noMoved, setNoMoved] = useState(false)
  const [noAttempts, setNoAttempts] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const messages = [
    "No 😐",
    "Are you sure? 🤨",
    "Really sure? 😟",
    "Think again! 🥺",
    "Pretty please? 💜",
    "Last chance! 😭",
    "You're breaking my heart! 💔",
    "I'll be sad... 😢",
    "Come on! 🙏",
    "Just say yes! 😍",
  ]

  const shapes = [
    "rounded-full",
    "rounded-lg",
    "rounded-none",
    "rounded-full rotate-3",
    "rounded-3xl scale-110",
    "rounded-md -rotate-6",
    "rounded-full scale-90",
    "rounded-xl rotate-6 scale-105",
    "rounded-none -rotate-3 scale-95",
    "rounded-full scale-125",
  ]

  const bgColors = [
    "bg-secondary",
    "bg-secondary",
    "hsl(290, 40%, 65%)",
    "hsl(265, 55%, 68%)",
    "hsl(280, 50%, 72%)",
    "hsl(300, 40%, 60%)",
    "hsl(265, 50%, 55%)",
    "hsl(290, 45%, 60%)",
    "hsl(275, 55%, 50%)",
    "hsl(265, 60%, 45%)",
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        }
      },
      { threshold: 0.1 }
    )

    const children = sectionRef.current?.querySelectorAll("[data-animate]")
    children?.forEach((child) => observer.observe(child))

    return () => observer.disconnect()
  }, [])

  const moveNoButton = useCallback(() => {
    if (!containerRef.current) return

    const container = containerRef.current.getBoundingClientRect()
    const buttonWidth = 120
    const buttonHeight = 48
    const maxX = container.width - buttonWidth
    const maxY = container.height - buttonHeight

    const newX = Math.random() * maxX
    const newY = Math.random() * maxY

    setNoPosition({ x: newX, y: newY })
    setNoMoved(true)
    setNoAttempts((prev) => Math.min(prev + 1, messages.length - 1))
  }, [messages.length])

  return (
    <section
      ref={sectionRef}
      className="relative z-10 px-6 py-20 flex flex-col items-center text-center"
    >
      <div data-animate className="opacity-0">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-20 h-20 text-primary mx-auto mb-6 animate-pulse-glow rounded-full"
          aria-hidden="true"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      <h2
        data-animate
        className="opacity-0 font-sans text-4xl md:text-6xl font-bold text-foreground mb-12 text-balance"
        style={{ animationDelay: "0.3s" }}
      >
        Will You Be My Valentine?
      </h2>

      <div
        ref={containerRef}
        data-animate
        className="opacity-0 relative w-full max-w-md h-40"
        style={{ animationDelay: "0.6s" }}
      >
        {/* Yes Button */}
        <button
          type="button"
          onClick={onYes}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground px-10 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-pulse-glow"
        >
          Yes!
        </button>

        {/* No Button */}
        <button
          type="button"
          onMouseEnter={moveNoButton}
          onTouchStart={(e) => {
            e.preventDefault()
            moveNoButton()
          }}
          className={`absolute z-20 px-6 py-3 text-base font-medium shadow-md transition-all duration-300 ease-in-out ${shapes[noAttempts]} ${noAttempts < 2 ? "bg-secondary text-secondary-foreground" : "text-primary-foreground"}`}
          style={{
            ...(noAttempts >= 2 ? { backgroundColor: bgColors[noAttempts] } : {}),
            ...(noMoved
              ? {
                  left: `${noPosition.x}px`,
                  top: `${noPosition.y}px`,
                  transform: "none",
                }
              : {
                  left: "50%",
                  top: "calc(50% + 60px)",
                  transform: "translateX(-50%)",
                }),
          }}
        >
          {messages[noAttempts]}
        </button>
      </div>
    </section>
  )
}
