import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { buttonStyles } from '@/lib/button-styles'
import { mentoria, portraits, whatsappLink } from '@/lib/site-data'

export function MentoriaHighlight() {
  return (
    <section aria-labelledby="mentoria-title" className="relative overflow-hidden bg-accent py-20 sm:py-28">
      <Reveal variant="none" className="absolute inset-x-0 top-10 px-5 sm:px-8">
        <div className="light-line mx-auto max-w-7xl" aria-hidden="true" />
      </Reveal>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal variant="image" className="relative aspect-[3/4] overflow-hidden lg:col-span-5">
          <Image
            src={portraits.mentoriaFeature.src || '/placeholder.svg'}
            alt={portraits.mentoriaFeature.alt}
            fill
            sizes="(min-width: 1024px) 460px, 100vw"
            className="animate-drift object-cover object-[50%_20%]"
          />
        </Reveal>

        <div className="flex flex-col gap-7 lg:col-span-7">
          <Reveal>
            <p className="kicker">{`${mentoria.name} · ${mentoria.kicker}`}</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 id="mentoria-title" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
              {mentoria.headline} <em className="text-gold-deep">{mentoria.headlineAccent}</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="max-w-[56ch] text-base leading-relaxed text-foreground/75">{mentoria.intro}</p>
          </Reveal>
          <Reveal delay={300} className="flex flex-col gap-3 sm:flex-row">
            <Link href="/mentoria" className={buttonStyles.solid}>
              Conhecer a mentoria
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(mentoria.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles.outline}
            >
              Falar pelo WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
