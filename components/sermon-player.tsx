"use client"

import { useEffect, useRef } from "react"

let currentlyPlaying: HTMLAudioElement | null = null

interface SermonPlayerProps {
  src: string
  title: string
}

export function SermonPlayer({ src, title }: SermonPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (audio && currentlyPlaying === audio) {
        currentlyPlaying = null
      }
    }
  }, [])

  const handlePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (currentlyPlaying && currentlyPlaying !== audio) {
      currentlyPlaying.pause()
    }
    currentlyPlaying = audio
  }

  return (
    <audio
      ref={audioRef}
      controls
      preload="metadata"
      className="w-full h-10"
      aria-label={`Audio: ${title}`}
      onPlay={handlePlay}
    >
      <source src={src} type="audio/mpeg" />
      Your browser does not support the audio element.
    </audio>
  )
}
