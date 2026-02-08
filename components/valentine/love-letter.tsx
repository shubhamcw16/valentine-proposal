"use client"

import { useEffect, useRef } from "react"

export function LoveLetter() {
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
      className="relative z-10 px-6 py-20 flex justify-center"
    >
      <div className="max-w-2xl w-full bg-card rounded-2xl shadow-lg p-8 md:p-12 border border-border">
        <div data-animate className="opacity-0 text-center mb-8">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-10 h-10 text-primary mx-auto mb-4"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground text-balance">
            A Letter For You
          </h2>
        </div>

        <div
          data-animate
          className="opacity-0 space-y-5 text-foreground/80 leading-relaxed text-base md:text-lg"
          style={{ animationDelay: "0.3s" }}
        >
          <p>My Dearest,</p>

          <p>
            We did not fall in love on day one. I didn't fall for you the moment I saw you.It took time or I was just not aware, and it took countless moments of simply being together before I truly understood what I had found.
          </p>

          <p>
            But when I finally fell in love with you I fell completely. So deeply that I know I will never fall out—not in this lifetime, not even beyond it. This love has become part of who I am.
          </p>

          <p>
            We have come such a long way together. Through everything we've been through, you have been there. You have been my safe place, my greatest supporter, and my truest friend. Thank you for staying with me, for believing in us even when things weren't easy.
          </p>

          <p>
            I know I am not the most romantic person. I don't always have the right words or know how to show it the way others might. But I will love you with everything I have. With my whole heart, with everything in me, every single day.
          </p>

          <p>
            I love the way your eyes crinkle when you laugh, the way you care so deeply and the way you never give up on what matters. You make me want to be better.
          </p>

          <p>
            I cannot imagine my life without you in it. You are everything to me, and I am grateful for you every single day.
          </p>

          <p className="text-primary font-medium italic text-right mt-8">
            Forever Yours
          </p>
        </div>
      </div>
    </section>
  )
}
