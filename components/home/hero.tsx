import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ConsultButton } from '@/components/consult/consult-button'
import { buttonStyles } from '@/lib/button-styles'
import { doctor, portraits, stats } from '@/lib/site-data'

const d = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="order-2 flex flex-col gap-8 lg:order-1 lg:col-span-7 lg:pr-6">
          <p className="kicker animate-rise" style={d(500)}>
            {`${doctor.role} · ${doctor.cro}`}
          </p>

          <h1 id="hero-title" className="flex flex-col font-serif font-light leading-[0.92] tracking-[-0.01em]">
            <span className="animate-rise text-2xl italic text-gold-deep sm:text-3xl" style={d(600)}>
              Dr.
            </span>
            <span className="animate-rise text-[3.4rem] sm:text-7xl xl:text-[5.75rem]" style={d(700)}>
              Luís Fernando
            </span>
            <span className="animate-rise text-[3.4rem] sm:text-7xl xl:text-[5.75rem]" style={d(820)}>
              Andrade
            </span>
          </h1>

          <div className="h-px w-40 bg-gold animate-draw-x" style={d(1000)} aria-hidden="true" />

          <div className="flex flex-col gap-5">
            <p className="animate-rise font-serif text-2xl italic leading-snug text-balance sm:text-[1.7rem]" style={d(1050)}>
              Harmonização orofacial e estética facial para melhorar sem deixar de parecer com você.
            </p>
            <p className="animate-rise max-w-[52ch] text-base leading-relaxed text-muted-foreground" style={d(1150)}>
              {doctor.approach} Tudo começa por uma consulta honesta, não pelo procedimento.
            </p>
          </div>

          <div className="animate-rise flex flex-col gap-3 sm:flex-row" style={d(1250)}>
            <ConsultButton />
            <Link href="#procedimentos" className={buttonStyles.outline}>
              Ver procedimentos
            </Link>
          </div>

          <dl className="animate-rise grid grid-cols-3 gap-4 border-t border-border pt-6" style={d(1400)}>
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-3xl font-light sm:text-4xl">{stat.value}</dd>
                <dd className="text-xs leading-snug text-muted-foreground sm:text-[13px]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative order-1 lg:order-2 lg:col-span-5">
          <div className="absolute -right-5 top-10 bottom-0 w-[78%] bg-card sm:-right-8 lg:-right-24" aria-hidden="true" />
          <div className="absolute -left-2 top-0 h-[70%] w-px bg-gold animate-draw-y sm:left-4" style={d(900)} aria-hidden="true" />
          <div className="relative mx-auto w-[86%] max-w-[480px] sm:w-[70%] lg:w-full">
            <div className="animate-curtain relative aspect-[3/4] overflow-hidden" style={d(150)}>
              <Image
                src={portraits.hero.src || '/placeholder.svg'}
                alt={portraits.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 520px, 86vw"
                className="animate-settle object-cover object-[50%_20%]"
                style={d(150)}
              />
            </div>
            <p
              className="animate-rise absolute -right-3 bottom-8 origin-bottom-right -rotate-90 translate-x-full text-[11px] uppercase tracking-[0.3em] text-muted-foreground sm:-right-6"
              style={d(1500)}
            >
              Jardim Paulista · São Paulo
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
