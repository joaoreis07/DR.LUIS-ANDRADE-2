'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import type { ResultPair } from '@/lib/site-data'
import { BeforeAfter } from './before-after'

export function ResultsGallery({ results, procedureName, stacked = false, compact = false, sideBySide = false, defaultSideBySide = false }: { results: ResultPair[]; procedureName: string; stacked?: boolean; compact?: boolean; sideBySide?: boolean; defaultSideBySide?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<ResultPair | null>(null)
  const [sideViews, setSideViews] = useState<string[]>(() => defaultSideBySide ? results.map((pair) => pair.id) : [])

  const openFull = (pair: ResultPair) => {
    setActive(pair)
    requestAnimationFrame(() => dialogRef.current?.showModal())
  }

  return (
    <>
      <ol className={compact ? results.length > 1 ? 'mx-auto grid max-w-5xl grid-cols-1 items-start gap-6 lg:grid-cols-2' : 'mx-auto grid max-w-3xl grid-cols-1 items-start gap-6' : 'flex flex-col gap-16 sm:gap-24'}>
        {results.map((pair, i) => (
          <li key={pair.id}>
            <figure className="flex flex-col gap-5">
              <div className="border border-border bg-background p-2 sm:p-3">
                {sideBySide && !sideViews.includes(pair.id) ? (
                  <div className="flex h-[280px] items-center justify-center sm:h-[320px]">
                    <BeforeAfter pair={pair} priority={i === 0} compact />
                  </div>
                ) : sideBySide ? (
                  <div className="grid h-[280px] w-full grid-cols-2 gap-2 sm:h-[320px]">
                    {[{ label: 'Antes', photo: pair.before }, { label: 'Depois', photo: pair.after }].map(({ label, photo }) => (
                      <figure key={label} className="flex min-w-0 flex-col gap-2">
                        <figcaption className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</figcaption>
                        <div className="relative min-h-0 flex-1 overflow-hidden">
                          <Image src={photo.src} alt={photo.alt} fill unoptimized className="object-cover" style={{ objectPosition: pair.id === 'preenchimento-labial-2' ? '75% center' : 'center' }} />
                        </div>
                      </figure>
                    ))}
                  </div>
                ) : compact ? (
                  <BeforeAfter pair={pair} priority={i === 0} compact />
                ) : stacked ? (
                  <div className={`flex flex-col gap-4 ${compact ? 'mx-auto w-full max-w-[420px]' : pair.before.height > pair.before.width ? 'mx-auto max-w-[640px]' : ''}`}>
                    {[{ label: 'Antes', photo: pair.before }, { label: 'Depois', photo: pair.after }].map(({ label, photo }) => (
                      <figure key={label} className="flex flex-col gap-2">
                        <figcaption className="px-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</figcaption>
                        {compact ? (
                          <div className="relative h-[240px] w-full bg-card sm:h-[280px]">
                            <Image src={photo.src} alt={photo.alt} fill unoptimized className="object-contain" />
                          </div>
                        ) : (
                          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized className="block h-auto w-full" />
                        )}
                      </figure>
                    ))}
                  </div>
                ) : (
                  <BeforeAfter pair={pair} priority={i === 0} />
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex flex-wrap items-baseline gap-3">
                  <span className="font-serif text-2xl">{pair.label}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{procedureName}</span>
                </span>
                <div className="flex flex-wrap items-center gap-4">
                {sideBySide && (
                  <button
                    type="button"
                    onClick={() => setSideViews((current) => current.includes(pair.id) ? current.filter((id) => id !== pair.id) : [...current, pair.id])}
                    className="inline-flex items-center gap-1 text-sm text-gold-deep"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                    {sideViews.includes(pair.id) ? 'Usar seta deslizante' : 'Ver lado a lado'}
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => openFull(pair)}
                  className="link-underline flex items-center gap-2 pb-1 text-sm text-foreground/80 hover:text-foreground"
                >
                  <Expand className="size-4 text-gold-deep" aria-hidden="true" />
                  Ver fotos completas
                </button>
                </div>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialogRef}
        aria-label={active ? `${procedureName}, ${active.label}, fotos completas` : 'Fotos completas'}
        className="sheet m-auto w-[min(1200px,94vw)] bg-background p-0 text-foreground"
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        onClose={() => setActive(null)}
      >
        {active && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <p className="font-serif text-xl">{`${procedureName} · ${active.label}`}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="flex size-10 items-center justify-center rounded-full hover:bg-card"
                aria-label="Fechar"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className={`grid max-h-[80dvh] gap-4 overflow-y-auto p-4 ${compact ? 'md:grid-cols-2' : stacked ? 'grid-cols-1' : 'md:grid-cols-2'}`}>
              {[
                { label: 'Antes', photo: active.before },
                { label: 'Depois', photo: active.after },
              ].map(({ label, photo }) => (
                <figure key={label} className="flex flex-col gap-2">
                  <Image
                    src={photo.src || '/placeholder.svg'}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 768px) 600px, 94vw"
                    unoptimized={stacked}
                    className={compact ? 'h-auto max-h-[60dvh] w-full object-contain' : 'h-auto w-full'}
                  />
                  <figcaption className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
