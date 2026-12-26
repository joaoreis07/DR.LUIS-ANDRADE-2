import { Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { contact, testimonials } from '@/lib/site-data'

export function Testimonials() {
  return (
    <section aria-labelledby="depoimentos-title" className="bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="kicker">Quem já passou por aqui</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="depoimentos-title" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl">
                Cuidada, <em className="text-gold-deep">não vendida.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3"
              aria-label="Nota 5,0 no Google. Ver avaliações no Google Maps"
            >
              <span className="font-serif text-4xl font-light">5,0</span>
              <span className="flex flex-col gap-1">
                <span className="flex gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </span>
                <span className="link-underline pb-0.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Avaliações no Google
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>

      <ul
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-6 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        aria-label="Depoimentos de pacientes"
      >
        {testimonials.map((item, i) => (
          <Reveal
            as="li"
            key={item.name}
            delay={i * 80}
            className="flex w-[84vw] max-w-md shrink-0 snap-start flex-col justify-between gap-8 border border-border bg-background p-7 sm:w-[26rem] sm:p-9"
          >
            <blockquote className="font-serif text-xl leading-snug sm:text-[1.4rem]">{`“${item.text}”`}</blockquote>
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              {item.name}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
