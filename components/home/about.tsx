import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { doctor, portraits } from '@/lib/site-data'

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="pb-24 pt-8 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          <Reveal variant="image" className="relative aspect-[3/4] w-[82%] overflow-hidden sm:w-[70%] lg:w-[78%]">
            <Image
              src={portraits.about.src || '/placeholder.svg'}
              alt={portraits.about.alt}
              fill
              sizes="(min-width: 1024px) 460px, 80vw"
              className="object-cover object-[50%_20%]"
            />
          </Reveal>
          <Reveal
            variant="image"
            delay={300}
            className="absolute -bottom-10 right-0 aspect-[3/4] w-[44%] overflow-hidden border-8 border-background sm:w-[36%] lg:w-[42%]"
          >
            <Image
              src={portraits.aboutDetail.src || '/placeholder.svg'}
              alt={portraits.aboutDetail.alt}
              fill
              sizes="(min-width: 1024px) 260px, 44vw"
              className="object-cover object-[50%_25%]"
            />
          </Reveal>
        </div>

        <div className="flex flex-col justify-center gap-8 pt-6 lg:col-span-6 lg:pl-8">
          <Reveal>
            <p className="kicker">O doutor</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 id="sobre-title" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
              Um rosto de cada vez, <em className="text-gold-deep">com a mesma atenção.</em>
            </h2>
          </Reveal>
          <Reveal delay={200} className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            <p>{doctor.bio}</p>
            <p className="text-foreground">{doctor.bioClosing}</p>
          </Reveal>

          <Reveal delay={300} as="ul" className="flex flex-col">
            {doctor.credentials.map((item) => (
              <li key={item} className="flex items-center gap-4 border-b border-border py-3.5 text-[15px]">
                <span className="size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </Reveal>

          <Reveal delay={400} as="figure" className="flex flex-col gap-3 pt-2">
            <blockquote className="font-serif text-2xl italic leading-snug text-balance sm:text-[1.75rem]">
              {`“${doctor.philosophy}”`}
            </blockquote>
            <figcaption className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{doctor.name}</figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
