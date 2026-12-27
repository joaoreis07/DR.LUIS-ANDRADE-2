'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { testimonials } from '@/lib/site-data'

function getScrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export function TestimonialCarousel() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const scrollByOne = useCallback((direction: -1 | 1, pause = true) => {
    const track = trackRef.current
    const firstSlide = track?.children.item(0) as HTMLElement | null
    if (!track || !firstSlide) return

    if (pause) setIsPlaying(false)
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    const step = firstSlide.getBoundingClientRect().width + gap
    const maxScroll = track.scrollWidth - track.clientWidth
    const atStart = track.scrollLeft <= 2
    const atEnd = track.scrollLeft >= maxScroll - 2
    let left: number
    if (direction === 1) {
      left = atEnd ? 0 : Math.min(track.scrollLeft + step, maxScroll)
    } else {
      left = atStart ? maxScroll : Math.max(track.scrollLeft - step, 0)
    }

    track.scrollTo({ left, behavior: getScrollBehavior() })
    const nextIndex = left === 0 ? 0 : Math.min(testimonials.length - 1, Math.round(left / step))
    setActiveIndex(nextIndex)
  }, [])

  useEffect(() => {
    if (!isPlaying) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) {
      setIsPlaying(false)
      return
    }

    const timer = window.setInterval(() => {
      if (!document.hidden) scrollByOne(1, false)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [isPlaying, scrollByOne])

  const syncActiveSlide = () => {
    const track = trackRef.current
    if (!track) return

    const firstSlide = track.children.item(0) as HTMLElement | null
    if (!firstSlide) return
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    const step = firstSlide.getBoundingClientRect().width + gap
    const nextIndex = Math.min(testimonials.length - 1, Math.round(track.scrollLeft / step))
    setActiveIndex((current) => current === nextIndex ? current : nextIndex)
  }

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Depoimentos de pacientes"
    >
      <ul
        ref={trackRef}
        onScroll={syncActiveSlide}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-6 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        aria-label="Depoimentos"
        aria-live={isPlaying ? 'off' : 'polite'}
      >
        {testimonials.map((item, i) => (
          <li
            key={item.name}
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${testimonials.length}`}
            className="w-[84vw] max-w-md shrink-0 snap-start sm:w-[26rem]"
          >
            <Reveal delay={i * 80} className="flex h-full flex-col justify-between gap-8 border border-border bg-background p-7 sm:p-9">
              <blockquote className="font-serif text-xl leading-snug sm:text-[1.4rem]">{`“${item.text}”`}</blockquote>
              <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                {item.name}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mx-5 mt-2 flex items-center justify-between gap-4 sm:mx-8 lg:mx-auto lg:max-w-7xl">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground" aria-live={isPlaying ? 'off' : 'polite'}>
          {String(activeIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label={isPlaying ? 'Pausar rotação dos depoimentos' : 'Retomar rotação dos depoimentos'}
          >
            {isPlaying ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => scrollByOne(-1)}
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Depoimento anterior"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByOne(1)}
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Próximo depoimento"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
