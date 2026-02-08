"use client"

import { useState } from "react"
import { MusicToggle } from "@/components/valentine/music-toggle"
import { FloatingHearts } from "@/components/valentine/floating-hearts"
import { HeroSection } from "@/components/valentine/hero-section"
import { MemoryLane } from "@/components/valentine/memory-lane"
import { LoveLetter } from "@/components/valentine/love-letter"
import { TheQuestion } from "@/components/valentine/the-question"
import { Celebration } from "@/components/valentine/celebration"

export default function Page() {
  const [saidYes, setSaidYes] = useState(false)

  if (saidYes) {
    return (
      <main className="min-h-screen">
        <MusicToggle />
        <Celebration />
      </main>
    )
  }

  return (
    <main className="min-h-screen relative">
      <MusicToggle />
      <FloatingHearts />
      <HeroSection />
      <MemoryLane />
      <LoveLetter />
      <TheQuestion onYes={() => setSaidYes(true)} />
    </main>
  )
}
