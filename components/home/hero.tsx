import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ConsultButton } from '@/components/consult/consult-button'
import { doctor, portraits } from '@/lib/site-data'

const d = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-[#071426] text-[#f8f4ef]">
      <div className="absolute inset-0 z-0 lg:left-[39%]">
        <Image
          src={portraits.mentoria.src}
          alt={portraits.mentoria.alt}
          fill
          priority
          sizes="(min-width: 1024px) 61vw, 100vw"
          className="animate-settle origin-top scale-[1.12] -translate-y-[8%] object-cover object-[50%_15%] opacity-100 sm:scale-100 sm:translate-y-0 sm:object-[52%_16%] lg:object-[50%_22%]"
          style={d(120)}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,20,38,.52),rgba(7,20,38,.18)_58%,rgba(7,20,38,.04))] lg:bg-[linear-gradient(90deg,#071426_0%,rgba(7,20,38,.9)_12%,rgba(7,20,38,.34)_42%,transparent_72%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#071426_0%,rgba(7,20,38,.94)_22%,rgba(7,20,38,.68)_48%,rgba(7,20,38,.08)_100%)] lg:bg-[linear-gradient(0deg,rgba(7,20,38,.58),transparent_36%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl items-end px-5 pb-14 pt-[20svh] sm:px-8 sm:pb-20 sm:pt-[22svh] lg:items-center lg:pb-24 lg:pt-32">
        <div className="flex w-full max-w-[690px] flex-col gap-6 sm:gap-7 lg:max-w-[650px]">
          <p className="kicker animate-rise !text-[#d7b879]" style={d(350)}>
            {`${doctor.role} · ${doctor.cro}`}
          </p>

          <h1 id="hero-title" className="flex max-w-full flex-row flex-wrap items-baseline gap-x-3 font-serif text-[2.8rem] font-light leading-[0.94] tracking-[-0.025em] sm:text-7xl lg:max-w-[11ch] lg:flex-col lg:gap-0 lg:text-[6.2rem]">
            <span className="animate-rise" style={d(450)}>Dr. Luís Fernando</span>
            <em className="animate-rise text-[#d7b879]" style={d(560)}>Andrade</em>
          </h1>

          <p className="animate-rise max-w-[29ch] font-serif text-2xl italic leading-snug text-white/85 sm:text-3xl" style={d(850)}>
            Ciência, precisão e naturalidade.
          </p>
          <p className="animate-rise max-w-[48ch] text-base leading-relaxed text-white/75 sm:text-lg" style={d(980)}>
            Harmonização orofacial, estética regenerativa e odontologia estética com planejamento individualizado.
          </p>

          <div className="animate-rise flex flex-col gap-3 pt-1 sm:flex-row" style={d(1120)}>
            <ConsultButton className="!bg-[#f5f0e9] !text-[#111c2b] hover:!bg-[#d7b879]" />
            <Link href="#procedimentos" className="group inline-flex h-13 items-center justify-center gap-3 rounded-full border border-white/40 px-7 text-sm tracking-wide text-white transition-all duration-500 hover:border-[#d7b879] hover:bg-white/10">
              Conheça os procedimentos <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-5 hidden items-center gap-4 pb-7 text-[10px] uppercase tracking-[0.3em] text-white/60 sm:left-8 lg:flex">
        <span className="h-10 w-px bg-[#d7b879]" /> Role para conhecer
      </div>
    </section>
  )
}
