"use client"

import { useEffect, useRef } from "react"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center z-10"
    >
      <div data-animate className="opacity-0 mb-6">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-16 h-16 text-primary mx-auto animate-float"
          aria-hidden="true"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      <h1
        data-animate
        className="opacity-0 font-sans text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance"
        style={{ animationDelay: "0.3s" }}
      >
        Hello, My Love
      </h1>

      <p
        data-animate
        className="opacity-0 mt-6 text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed"
        style={{ animationDelay: "0.6s" }}
      >
        I made something special just for you. Scroll down to take a walk through our memories together.
      </p>

      <div
        data-animate
        className="opacity-0 mt-12"
        style={{ animationDelay: "0.9s" }}
      >
        <a
          href="#memories"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
        >
          <span>Scroll down</span>
          <svg
            className="w-4 h-4 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  )
}
