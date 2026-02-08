"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

interface Memory {
  src: string
  caption: string
}

const memories: Memory[] = [
  { src: "/images/1.jpg"},
  { src: "/images/2.jpg"},
  { src: "/images/3.jpg"},
  { src: "/images/4.jpg"},
  { src: "/images/5.jpg"},
  { src: "/images/13.jpg"},
  { src: "/images/9.jpg"},
  { src: "/images/12.jpg"},
]

export function MemoryLane() {
  const [selectedImage, setSelectedImage] = useState<Memory | null>(null)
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

    const cards = sectionRef.current?.querySelectorAll("[data-animate]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section
        id="memories"
        ref={sectionRef}
        className="relative z-10 px-6 py-20 max-w-6xl mx-auto"
      >
        <h2
          data-animate
          className="opacity-0 font-sans text-3xl md:text-5xl font-bold text-center text-foreground mb-4 text-balance"
        >
          Our Memory Lane
        </h2>
        <p
          data-animate
          className="opacity-0 text-center text-muted-foreground mb-12 max-w-lg mx-auto leading-relaxed"
          style={{ animationDelay: "0.2s" }}
        >
          Every moment with you is a treasure. Here are some of my favorites.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {memories.map((memory, index) => (
            <button
              key={memory.src}
              data-animate
              className="opacity-0 group relative aspect-square rounded-lg overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              style={{ animationDelay: `${0.1 * index}s` }}
              onClick={() => setSelectedImage(memory)}
              type="button"
              aria-label={`View photo: ${memory.caption}`}
            >
              <Image
                src={memory.src || "/placeholder.svg"}
                alt={memory.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-end">
                <p className="text-card p-3 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed">
                  {memory.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-6"
          onClick={() => setSelectedImage(null)}
          onKeyDown={(e) => e.key === "Escape" && setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo: ${selectedImage.caption}`}
        >
          <div
            className="relative max-w-2xl w-full bg-card rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={() => {}}
          >
            <div className="relative aspect-square md:aspect-video">
              <Image
                src={selectedImage.src || "/placeholder.svg"}
                alt={selectedImage.caption}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 50vw"
                priority
              />
            </div>
            <div className="p-4 text-center">
              <p className="text-foreground font-medium text-lg">
                {selectedImage.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-card/80 text-foreground hover:bg-card transition-colors"
              aria-label="Close photo"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
