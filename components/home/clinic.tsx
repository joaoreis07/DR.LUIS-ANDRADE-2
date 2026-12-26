import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { clinicHighlights, clinicPhotos, contact } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const layout = [
  'col-span-2 aspect-[4/5] md:col-span-6 md:row-span-2 md:aspect-auto',
  'col-span-1 aspect-[3/4] md:col-span-3 md:aspect-auto',
  'col-span-1 aspect-[3/4] md:col-span-3 md:aspect-auto',
  'col-span-1 aspect-[3/4] md:col-span-3 md:aspect-auto',
  'col-span-1 aspect-[3/4] md:col-span-3 md:aspect-auto',
]

export function Clinic() {
  const photos = clinicPhotos.slice(0, layout.length)
  return (
    <section id="clinica" aria-labelledby="clinica-title" className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal>
              <p className="kicker">A clínica</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="clinica-title" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
                Um espaço reservado, <em className="text-gold-deep">pensado para você.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} as="ul" className="flex flex-col justify-end gap-3 lg:col-span-5">
            {clinicHighlights.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(0,20rem))]">
          {photos.map((photo, i) => (
            <li key={photo.src} className={cn('group relative overflow-hidden bg-card', layout[i])}>
              <Reveal variant="image" delay={i * 100} className="absolute inset-0">
                <Image
                  src={photo.src || '/placeholder.svg'}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 50vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-silk)] group-hover:scale-[1.04]"
                />
              </Reveal>
              <span className="absolute bottom-3 left-3 rounded-full bg-background/85 px-3 py-1 text-[11px] uppercase tracking-[0.2em] backdrop-blur-sm">
                {photo.caption}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 border-t border-border pt-12 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Endereço</p>
              <address className="font-serif text-2xl not-italic leading-snug sm:text-3xl">
                {contact.address}
                <br />
                {contact.district}
              </address>
              <p className="text-sm text-muted-foreground">{contact.locationNote}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Horário de atendimento</p>
              <dl className="flex flex-col gap-1 text-[15px]">
                {contact.hours.map((h) => (
                  <div key={h.days} className="flex gap-3">
                    <dt className="text-muted-foreground">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 self-start pb-1 text-sm"
            >
              Abrir no Google Maps
              <ArrowUpRight className="size-4 text-gold-deep" aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal delay={150} className="relative aspect-[16/10] overflow-hidden border border-border bg-card lg:col-span-7">
            <iframe
              src={contact.mapsEmbed}
              title="Mapa: localização do consultório do Dr. Luís Fernando Andrade"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full grayscale-[0.6] sepia-[0.15]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
