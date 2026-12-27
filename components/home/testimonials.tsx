import { Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { contact, stats, testimonials } from '@/lib/site-data'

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

        <div className="mb-12 grid grid-cols-3 border-y border-border/80 py-5 sm:mb-16 sm:py-7">
          {stats.map((stat) => (
            <div key={stat.label} className="px-3 text-center first:pl-0 last:pr-0 sm:px-8">
              <p className="font-serif text-3xl text-gold-deep sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:text-xs sm:tracking-[0.18em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="testimonial-marquee mx-auto grid h-[30rem] max-w-7xl grid-cols-1 gap-5 overflow-hidden px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3" aria-label="Depoimentos de pacientes">
        {[0, 1, 2].map((column) => {
          const items = testimonials.filter((_, index) => index % 3 === column)
          const reverse = column === 1
          return (
            <div key={column} className={`testimonial-marquee-track ${reverse ? 'testimonial-marquee-reverse' : ''} ${column === 2 ? 'hidden lg:block' : ''}`}>
              {[...items, ...items].map((item, index) => (
                <article key={`${item.name}-${index}`} className="mb-5 flex min-h-40 flex-col justify-between gap-6 border border-border bg-background p-6 sm:p-7">
                  <blockquote className="font-serif text-lg leading-snug sm:text-xl">“{item.text}”</blockquote>
                  <p className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground"><span className="h-px w-6 bg-gold" aria-hidden="true" />{item.name}</p>
                </article>
              ))}
            </div>
          )
        })}
      </div>
    </section>
  )
}
