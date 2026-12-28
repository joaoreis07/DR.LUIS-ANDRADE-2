'use client'

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ResultPair } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function BeforeAfter({ pair, priority = false, compact = false }: { pair: ResultPair; priority?: boolean; compact?: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const [hinted, setHinted] = useState(false)
  const [animating, setAnimating] = useState(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current
    if (!frame) return
    const rect = frame.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }, [])

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || hinted) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setHinted(true)
        setAnimating(true)
        setTimeout(() => setPosition(64), 500)
        setTimeout(() => setPosition(50), 1400)
        setTimeout(() => setAnimating(false), 2400)
      },
      { threshold: 0.6 },
    )
    observer.observe(frame)
    return () => observer.disconnect()
  }, [hinted])

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    setAnimating(false)
    updateFromClientX(event.clientX)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging) updateFromClientX(event.clientX)
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.releasePointerCapture(event.pointerId)
    setDragging(false)
  }

  const sourceRatio = pair.before.width / pair.before.height
  // Em cards compactos, pares verticais ficavam minúsculos dentro de um
  // contêiner largo. Um enquadramento 4:3 dá mais presença sem estourar a página.
  const ratio = compact && sourceRatio < 0.85 ? 4 / 3 : sourceRatio
  const smooth = animating && !dragging

  return (
    <div
      ref={frameRef}
      className={cn(
        'group/compare relative w-full select-none overflow-hidden bg-card touch-pan-y',
        dragging ? 'cursor-grabbing' : 'cursor-ew-resize',
      )}
      style={{ aspectRatio: ratio, ...(compact ? { maxWidth: '100%', marginInline: 'auto' } : {}) }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Image
        src={pair.before.src || '/placeholder.svg'}
        alt={pair.before.alt}
        fill
        sizes="(min-width: 1280px) 1100px, 100vw"
        priority={priority}
        draggable={false}
        className="pointer-events-none object-cover"
      />
      <div
        className={cn('absolute inset-0', smooth && 'transition-[clip-path] duration-1000 ease-[var(--ease-silk)]')}
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        <Image
          src={pair.after.src || '/placeholder.svg'}
          alt={pair.after.alt}
          fill
          sizes="(min-width: 1280px) 1100px, 100vw"
          priority={priority}
          draggable={false}
          className="pointer-events-none object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-foreground backdrop-blur-sm sm:left-5 sm:top-5">
        Antes
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-background/85 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-foreground backdrop-blur-sm sm:right-5 sm:top-5">
        Depois
      </span>

      <div
        className={cn(
          'pointer-events-none absolute inset-y-0 -translate-x-1/2',
          smooth && 'transition-[left] duration-1000 ease-[var(--ease-silk)]',
        )}
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <div className="mx-auto h-full w-px bg-gold shadow-[0_0_12px_rgba(184,151,90,0.6)]" />
        <div
          className={cn(
            'absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-background/90 text-gold-deep shadow-lg backdrop-blur-sm transition-transform duration-300 group-has-[:focus-visible]/compare:ring-2 group-has-[:focus-visible]/compare:ring-ring',
            dragging && 'scale-110',
          )}
        >
          <ChevronLeft className="-mr-1 size-4" />
          <ChevronRight className="-ml-1 size-4" />
        </div>
      </div>

      <label className="sr-only">
        {`Comparar antes e depois, ${pair.label}`}
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(position)}
          onChange={(event) => {
            setAnimating(false)
            setPosition(Number(event.target.value))
          }}
        />
      </label>
    </div>
  )
}
