'use client'

import React, { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

const ROUTES_WITHOUT_GLOBAL_BACKGROUND = ['/about'] as const

function MutedIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
    </svg>
  )
}

function UnmutedIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
  )
}

function BackgroundVideo({ videoRef }: { videoRef: React.RefObject<HTMLVideoElement | null> }) {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      <video
        ref={videoRef}
        aria-hidden="true"
        className="absolute min-w-full min-h-full w-auto h-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover"
        autoPlay loop muted playsInline preload="metadata"
      >
        <source src="/videos/background-loop-safari.mp4" type="video/mp4" />
        <source src="/videos/background-loop-v3.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}

function MuteButton({ isMuted, onToggle }: { isMuted: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white/70 hover:text-white p-2 md:p-3 rounded-full transition-all duration-300 border border-white/10 hover:border-white/30 cursor-pointer pointer-events-auto"
      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
      title={isMuted ? 'Click to unmute' : 'Click to mute'}
    >
      {isMuted ? <MutedIcon /> : <UnmutedIcon />}
    </button>
  )
}

const FADE_STEPS = 30

function BackgroundPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const fadeRef = useRef<number | undefined>(undefined)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
    return () => window.clearInterval(fadeRef.current)
  }, [])

  // Starting a fade cancels the one in progress, so a quick mute then unmute
  // can't be paused by the earlier fade-out finishing late.
  const fadeTo = (audio: HTMLAudioElement, target: number, durationMs: number, onDone?: () => void) => {
    window.clearInterval(fadeRef.current)
    const startVolume = audio.volume
    let step = 0
    fadeRef.current = window.setInterval(() => {
      step++
      const volume = startVolume + (target - startVolume) * (step / FADE_STEPS)
      audio.volume = Math.max(0, Math.min(1, volume))
      if (step >= FADE_STEPS) {
        window.clearInterval(fadeRef.current)
        onDone?.()
      }
    }, durationMs / FADE_STEPS)
  }

  const toggleMute = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!isMuted) {
      setIsMuted(true)
      fadeTo(audio, 0, 500, () => audio.pause())
      return
    }

    window.clearInterval(fadeRef.current)
    if (audio.paused) audio.volume = 0
    try {
      await audio.play()
    } catch {
      return
    }
    setIsMuted(false)
    fadeTo(audio, 1, 800)
  }

  return (
    <>
      <BackgroundVideo videoRef={videoRef} />
      <audio
        ref={audioRef}
        src="/videos/background-audio.m4a"
        loop
        preload="auto"
        aria-hidden="true"
      />
      <MuteButton isMuted={isMuted} onToggle={toggleMute} />
    </>
  )
}

// The player is its own component so its mute state unmounts with its audio.
// Keeping the state here would leave the button showing "on" over silence
// after a visit to a route without the background.
export default function VideoBackground() {
  const pathname = usePathname()

  if (ROUTES_WITHOUT_GLOBAL_BACKGROUND.includes(pathname as typeof ROUTES_WITHOUT_GLOBAL_BACKGROUND[number])) {
    return null
  }

  return <BackgroundPlayer />
}
