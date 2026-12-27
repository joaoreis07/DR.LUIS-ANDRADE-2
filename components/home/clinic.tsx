import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { clinicHighlights, clinicPhotos, contact } from '@/lib/site-data'

export function Clinic() {
  const photos = clinicPhotos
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

        <div className="clinic-gallery -mx-5 overflow-hidden sm:-mx-8" role="region" aria-label="Fotos da clínica">
          <div className="clinic-gallery__track flex w-max">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
              >
                {photos.map((photo) => (
                  <li key={`${copy}-${photo.src}`} className="group relative aspect-[4/5] w-[76vw] max-w-[26rem] shrink-0 overflow-hidden bg-card sm:w-[48vw] md:w-[36vw] lg:w-[29vw]">
                    <Image
                      src={photo.src || '/placeholder.svg'}
                      alt={copy === 0 ? photo.alt : ''}
                      fill
                      sizes="(min-width: 1280px) 416px, (min-width: 768px) 36vw, 76vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-silk)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-background/85 px-3 py-1 text-[11px] uppercase tracking-[0.2em] backdrop-blur-sm">
                      {photo.caption}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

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
