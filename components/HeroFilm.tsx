'use client'

import { useEffect, useRef, useState } from 'react'

type Connection = { saveData?: boolean; effectiveType?: string }

/**
 * Footage behind the headline. A still photograph shows first and stays if the visitor prefers less motion, is saving data
 * or is on a slow connection. Phones get a smaller, upright crop. The button pauses it.
 */
export function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState('')
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const c = (navigator as Navigator & { connection?: Connection }).connection
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || c?.saveData || /2g|3g/.test(c?.effectiveType ?? '')) return
    const pick = () => setSrc(window.matchMedia('(max-width: 760px)').matches ? '/video/leeds-terraces-phone.mp4' : '/video/leeds-terraces.mp4')
    // Wait until the page itself has loaded, so the film never slows down the words.
    if (document.readyState === 'complete') {
      const t = setTimeout(pick, 0)
      return () => clearTimeout(t)
    }
    window.addEventListener('load', pick, { once: true })
    return () => window.removeEventListener('load', pick)
  }, [])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) void v.play().catch(() => setPlaying(false))
    else v.pause()
  }

  return (
    <>
      <div className="film" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/leeds-terraces.webp" alt="" width={1600} height={900} fetchPriority="high" />
        {src && (
          <video
            ref={video}
            src={src}
            poster="/images/leeds-terraces.webp"
            className={playing ? 'is-playing' : undefined}
            autoPlay
            muted
            loop
            playsInline
            onPlaying={() => setPlaying(true)}
            tabIndex={-1}
          />
        )}
      </div>
      {src && <FilmButton video={video} toggle={toggle} />}
    </>
  )
}

function FilmButton({ video, toggle }: { video: React.RefObject<HTMLVideoElement | null>; toggle: () => void }) {
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const v = video.current
    if (!v) return
    const update = () => setPaused(v.paused)
    v.addEventListener('play', update)
    v.addEventListener('pause', update)
    return () => {
      v.removeEventListener('play', update)
      v.removeEventListener('pause', update)
    }
  }, [video])
  return (
    <button type="button" className="film__button" onClick={toggle}>
      {paused ? 'Play film' : 'Pause film'}
    </button>
  )
}
