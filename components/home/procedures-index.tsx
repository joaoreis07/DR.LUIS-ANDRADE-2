'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { mentoria, portraits, procedures } from '@/lib/site-data'
import { procedurePhotos } from '@/lib/procedure-photos'
import { cn } from '@/lib/utils'

const items = [
  ...procedures.map((item) => ({
    href: `/procedimentos/${item.slug}`,
    name: item.name,
    short: item.short,
    headline: item.headline,
    description: item.intro,
    approach: item.approachTitle,
    photo: item.slug === 'preenchimento-labial'
      ? { src: '/images/procedimentos/preenchimento-labial/previa-hidratacao.png', alt: 'Comparação antes e depois do preenchimento labial', width: 1128, height: 520 }
      : procedurePhotos[item.slug]?.[0] ?? item.cover,
    tag: item.results.length > 0 ? 'Com resultados' : procedurePhotos[item.slug]?.length ? 'Com fotos' : undefined,
    highlight: false,
  })),
  {
    href: '/mentoria',
    name: mentoria.name,
    short: 'Para profissionais que desejam aprofundar a prática em estética avançada.',
    headline: mentoria.headline,
    description: mentoria.intro,
    approach: 'Formação em estética avançada',
    photo: portraits.mentoria,
    tag: mentoria.kicker,
    highlight: true,
  },
]

export function ProceduresIndex() {
  const [active, setActive] = useState(0)

  return (
    <section id="procedimentos" aria-labelledby="procedimentos-title" className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="kicker">Áreas de atuação</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="procedimentos-title" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
                Procedimentos
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Escolha um procedimento para conhecer a abordagem do Dr. Luís Fernando e, quando disponíveis, os resultados
              de pacientes.
            </p>
          </Reveal>
        </div>

        <div className="md:hidden">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Explore os procedimentos</p>
            <span className="text-xs text-muted-foreground">Deslize para ver →</span>
          </div>
          <ul aria-label="Procedimentos" className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:thin]">
            {items.map((item, i) => (
              <li key={item.href} className="w-[85vw] max-w-[380px] shrink-0 snap-center">
                <Link href={item.href} className="group flex h-full flex-col overflow-hidden border border-border bg-card">
                  <div className="relative aspect-[16/10] overflow-hidden bg-background">
                    <Image
                      src={item.photo.src}
                      alt=""
                      fill
                      sizes="(max-width: 480px) 85vw, 380px"
                      className="object-cover"
                      style={{ objectPosition: item.highlight ? 'center 22%' : 'center' }}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs text-foreground">
                      {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    {item.tag && <p className="text-[10px] uppercase tracking-[0.2em] text-gold-deep">{item.tag}</p>}
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={cn('font-serif text-[1.9rem] font-light leading-tight', item.highlight && 'italic text-gold-deep')}>{item.name}</h3>
                      <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-gold-deep">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.short}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden gap-12 md:grid lg:grid-cols-12">
          <ul className="flex flex-col lg:col-span-7">
            {items.map((item, i) => (
              <Reveal as="li" key={item.href} delay={i * 70} className="border-t border-border last:border-b">
                <Link
                  href={item.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-3 py-5 sm:gap-5 sm:py-8"
                >
                  <span className="flex flex-1 flex-col gap-2">
                    <span className="flex flex-wrap items-center gap-3">
                      <span
                        className={cn(
                          'font-serif text-2xl font-light leading-tight transition-transform duration-700 ease-[var(--ease-silk)] sm:text-4xl lg:text-5xl lg:group-hover:translate-x-3',
                          item.highlight && 'italic text-gold-deep',
                        )}
                      >
                        {item.name}
                      </span>
                      {item.tag && (
                        <span
                          className={cn(
                            'rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.2em]',
                            item.highlight ? 'border-gold bg-accent text-foreground' : 'border-border text-muted-foreground',
                          )}
                        >
                          {item.tag}
                        </span>
                      )}
                    </span>
                    <span className="max-w-[46ch] text-sm leading-relaxed text-muted-foreground transition-transform duration-700 ease-[var(--ease-silk)] lg:group-hover:translate-x-3">
                      {item.short}
                    </span>
                  </span>
                  <span className="relative size-20 shrink-0 overflow-hidden bg-card sm:size-24 lg:hidden">
                    <Image src={item.photo.src} alt="" fill sizes="96px" className={item.href === '/procedimentos/preenchimento-labial' ? 'object-contain' : 'object-cover'} />
                    <span className="absolute bottom-1 right-1 flex size-6 items-center justify-center rounded-full bg-background/90 text-foreground">
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:border-gold group-hover:bg-primary group-hover:text-primary-foreground lg:flex">
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="hidden lg:col-span-5 lg:block">
            <article className="sticky top-28 flex flex-col gap-5 border border-border bg-card p-6 xl:p-8">
              <p className="kicker">{items[active].name}</p>
              <div key={items[active].href} className="flex flex-col gap-5">
                  <div className="relative w-full overflow-hidden">
                  <Image
                    src={items[active].photo.src}
                    alt={items[active].photo.alt}
                      width={items[active].photo.width}
                      height={items[active].photo.height}
                    sizes="(min-width: 1280px) 420px, 35vw"
                      className="block h-auto w-full"
                  />
                    {items[active].href === '/procedimentos/preenchimento-labial' && (
                      <div className="pointer-events-none absolute inset-x-2 top-2 flex justify-between gap-2">
                        <span className="rounded-full bg-background/90 px-3 py-1 text-xs">Antes</span>
                        <span className="rounded-full bg-background/90 px-3 py-1 text-xs">Depois</span>
                      </div>
                    )}
                </div>
                <h3 className="font-serif text-3xl font-light leading-tight text-gold-deep xl:text-4xl">
                  {items[active].headline}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">{items[active].description}</p>
                <p className="border-t border-border pt-5 text-sm leading-relaxed">{items[active].approach}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
