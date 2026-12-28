import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ConsultButton } from '@/components/consult/consult-button'
import { Reveal } from '@/components/reveal'
import { ResultsGallery } from '@/components/results/results-gallery'
import { VideoGallery } from '@/components/video-gallery'
import { doctor, getProcedure, procedures } from '@/lib/site-data'
import { lipResultPairs, procedurePhotos } from '@/lib/procedure-photos'

const d = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export function generateStaticParams() {
  return procedures.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const procedure = getProcedure(slug)
  if (!procedure) return {}
  return {
    title: procedure.name,
    description: `${procedure.intro} Consulta individual com o ${doctor.shortName}, no Jardim Paulista, São Paulo.`,
  }
}

export default async function ProcedurePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const procedure = getProcedure(slug)
  if (!procedure) notFound()

  const index = procedures.findIndex((item) => item.slug === slug)
  const prev = procedures[(index - 1 + procedures.length) % procedures.length]
  const next = procedures[(index + 1) % procedures.length]
  const results = slug === 'preenchimento-labial' ? [...procedure.results, ...lipResultPairs] : procedure.results
  const hasResults = results.length > 0
  const stackedResults = slug === 'blefaro-peel' || slug === 'preenchimento-labial'
  const photos = procedurePhotos[slug] ?? []
  const cover = slug === 'peelings-quimicos' || slug === 'harmonizacao-orofacial' ? procedure.cover : !hasResults && photos.length ? photos[0] : procedure.cover

  return (
    <article>
      <header className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-7">
            <nav aria-label="Trilha" className="animate-rise" style={d(100)}>
              <Link href="/#procedimentos" className="link-underline inline-flex items-center gap-2 pb-1 text-sm text-muted-foreground">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Procedimentos
              </Link>
            </nav>
            <p className="kicker animate-rise" style={d(200)}>
              {procedure.name}
            </p>
            <h1 className="font-serif text-5xl font-light leading-[1] text-balance sm:text-6xl lg:text-7xl">
              <span className="animate-rise block" style={d(300)}>
                {procedure.headline}
              </span>
              <em className="animate-rise block text-gold-deep" style={d(420)}>
                {procedure.headlineAccent}
              </em>
            </h1>
            <div className="h-px w-32 bg-gold animate-draw-x" style={d(600)} aria-hidden="true" />
            <p className="animate-rise max-w-[56ch] text-lg leading-relaxed text-muted-foreground" style={d(650)}>
              {procedure.intro}
            </p>
            <div className="animate-rise flex flex-col gap-3 sm:flex-row" style={d(780)}>
              <ConsultButton procedure={procedure.slug}>Quero avaliar meu caso</ConsultButton>
              {hasResults && (
                <a href="#resultados" className="link-underline inline-flex items-center gap-2 self-center pb-1 text-sm">
                  Ver resultados
                  <ArrowRight className="size-4 rotate-90" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="pointer-events-none absolute -right-5 bottom-0 top-12 w-3/4 bg-card sm:-right-8 lg:-right-24" aria-hidden="true" />
            <div
              className={`animate-curtain relative mx-auto w-full overflow-hidden bg-card ${hasResults ? 'aspect-[2/1]' : photos.length ? 'aspect-square' : 'aspect-[3/4] sm:w-[60%] lg:w-full'}`}
              style={d(150)}
            >
              <Image
                src={cover.src || '/placeholder.svg'}
                alt={cover.alt}
                fill
                priority
                sizes="(min-width: 1024px) 440px, 80vw"
                className={cover.width / cover.height >= 2 ? 'object-cover' : hasResults || photos.length ? 'object-contain' : 'animate-settle object-cover object-[50%_20%]'}
              />
            </div>
            {hasResults && (
              <p className="relative z-10 mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Resultado do caso 01
              </p>
            )}
          </div>
        </div>
      </header>

      <section aria-labelledby="para-quem" className="bg-card py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal>
              <p className="kicker">Para quem é</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="para-quem" className="font-serif text-3xl font-light leading-tight text-balance sm:text-4xl">
                Talvez você se reconheça aqui.
              </h2>
            </Reveal>
            <Reveal delay={200} as="ul" className="flex flex-col">
              {procedure.forWhom.map((item) => (
                <li key={item} className="flex items-center gap-4 border-b border-foreground/15 py-4 text-[15px]">
                  <span className="size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </Reveal>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:pl-10">
            <Reveal>
              <p className="kicker">A abordagem do doutor</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-serif text-3xl font-light leading-tight text-balance sm:text-4xl">
                {procedure.approachTitle}
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground">{procedure.approach}</p>
            </Reveal>
            <Reveal delay={300} as="ul" className="grid gap-x-8 sm:grid-cols-2">
              {procedure.expect.map((item) => (
                <li key={item} className="flex gap-3 border-t border-foreground/15 py-4 text-[15px] leading-relaxed">
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {hasResults && (
        <section id="resultados" aria-labelledby="resultados-title" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-6">
                <Reveal>
                  <p className="kicker">Resultados</p>
                </Reveal>
                <Reveal delay={100}>
                  <h2 id="resultados-title" className="font-serif text-4xl font-light leading-[1.05] sm:text-5xl">
                    {`Antes e depois · ${procedure.name}`}
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={200}>
                <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {slug === 'preenchimento-labial' ? 'Veja o antes e depois lado a lado ou use a seta deslizante. ' : 'Arraste a seta para comparar ou escolha ver lado a lado. '}
                  Resultados variam conforme cada caso e avaliação individual.
                </p>
              </Reveal>
            </div>
            <ResultsGallery results={results} procedureName={procedure.name} stacked={stackedResults} compact sideBySide defaultSideBySide={slug === 'preenchimento-labial'} />
          </div>
        </section>
      )}

      {photos.length > 0 && slug !== 'preenchimento-labial' && (
        <section className="py-20 sm:py-28" aria-labelledby="galeria-title">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="kicker mb-5">Fotos</p>
            <h2 id="galeria-title" className="mb-10 font-serif text-4xl font-light sm:text-5xl">
              { `Galeria · ${procedure.name}` }
            </h2>
            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo, i) => (
                <figure key={photo.src} className="flex flex-col gap-3">
                    <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`Abrir foto ${i + 1} de ${procedure.name}`} className="relative block h-64 w-full overflow-hidden bg-card sm:h-72">
                      <Image src={photo.src} alt={`${photo.alt} · foto ${i + 1}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={photo.width / photo.height >= 2 ? 'object-cover' : 'object-contain'} />
                  </a>
                  <figcaption className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Foto {i + 1}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {procedure.videos.length > 0 && (
        <section aria-labelledby="videos-title" className="bg-card py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-12">
              <h2 id="videos-title" className="font-serif text-4xl font-light sm:text-5xl">
                Vídeos
              </h2>
            </Reveal>
            <VideoGallery videos={procedure.videos} />
          </div>
        </section>
      )}

      <section aria-label="Agendar consulta" className="border-y border-border bg-accent py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <p className="max-w-xl font-serif text-3xl font-light leading-tight text-balance sm:text-4xl">
              {`Comece pelo começo: uma consulta honesta sobre ${procedure.name.toLowerCase()}.`}
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ConsultButton procedure={procedure.slug} />
          </Reveal>
        </div>
      </section>

      <nav aria-label="Outros procedimentos" className="mx-auto grid max-w-7xl sm:grid-cols-2">
        {[
          { item: prev, label: 'Anterior', align: 'items-start text-left' },
          { item: next, label: 'Próximo', align: 'items-start text-left sm:items-end sm:text-right' },
        ].map(({ item, label, align }) => (
          <Link
            key={label}
            href={`/procedimentos/${item.slug}`}
            className={`group flex flex-col gap-2 border-b border-border px-5 py-10 transition-colors hover:bg-card sm:border-b-0 sm:px-8 sm:py-14 ${align}`}
          >
            <span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{label}</span>
            <span className="font-serif text-3xl font-light transition-colors group-hover:text-gold-deep sm:text-4xl">
              {item.name}
            </span>
          </Link>
        ))}
      </nav>
    </article>
  )
}
