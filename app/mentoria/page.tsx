import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { VideoGallery } from '@/components/video-gallery'
import { buttonStyles } from '@/lib/button-styles'
import { doctor, mentoria, portraits, whatsappLink } from '@/lib/site-data'

const d = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export const metadata: Metadata = {
  title: 'Mentoria VIP para profissionais',
  description: `${mentoria.intro} Fale com a equipe do ${doctor.shortName} pelo WhatsApp.`,
}

export default function MentoriaPage() {
  const link = whatsappLink(mentoria.whatsappMessage)
  return (
    <article>
      <header className="relative overflow-hidden bg-accent pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-7">
            <p className="kicker animate-rise" style={d(150)}>
              {`${mentoria.name} · ${mentoria.kicker}`}
            </p>
            <h1 className="font-serif text-5xl font-light leading-[1] text-balance sm:text-6xl lg:text-7xl">
              <span className="animate-rise block" style={d(250)}>
                {mentoria.headline}
              </span>
              <em className="animate-rise block text-gold-deep" style={d(380)}>
                {mentoria.headlineAccent}
              </em>
            </h1>
            <div className="h-px w-32 bg-gold animate-draw-x" style={d(550)} aria-hidden="true" />
            <p className="animate-rise max-w-[56ch] text-lg leading-relaxed text-foreground/75" style={d(600)}>
              {mentoria.intro}
            </p>
            <div className="animate-rise" style={d(720)}>
              <a href={link} target="_blank" rel="noopener noreferrer" className={buttonStyles.solid}>
                Quero saber da próxima turma
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="animate-curtain relative mx-auto aspect-[3/4] w-[80%] overflow-hidden sm:w-[60%] lg:w-full" style={d(100)}>
              <Image
                src={portraits.mentoriaAlt.src || '/placeholder.svg'}
                alt={portraits.mentoriaAlt.alt}
                fill
                priority
                sizes="(min-width: 1024px) 440px, 80vw"
                className="animate-settle object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="mentoria-pilares" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 flex flex-col gap-6">
            <Reveal>
              <p className="kicker">Por que com o Dr. Luís</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="mentoria-pilares" className="max-w-3xl font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl">
                A filosofia do consultório, <em className="text-gold-deep">aplicada à formação.</em>
              </h2>
            </Reveal>
          </div>
          <ul className="grid gap-px border border-border bg-border md:grid-cols-3">
            {mentoria.pillars.map((pillar, i) => (
              <Reveal as="li" key={pillar.title} delay={i * 120} className="flex flex-col gap-4 bg-background p-8 sm:p-10">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                <h3 className="font-serif text-2xl sm:text-[1.75rem]">{pillar.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{pillar.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mentoria-para-quem" className="bg-card py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal variant="image" className="relative aspect-[3/4] overflow-hidden lg:col-span-5">
            <Image
              src={portraits.mentoriaOther.src || '/placeholder.svg'}
              alt={portraits.mentoriaOther.alt}
              fill
              sizes="(min-width: 1024px) 440px, 100vw"
              className="object-cover object-[50%_20%]"
            />
          </Reveal>
          <div className="flex flex-col gap-6 lg:col-span-7 lg:pl-10">
            <Reveal>
              <p className="kicker">Para quem é</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="mentoria-para-quem" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl">
                Profissionais que querem ir além da técnica.
              </h2>
            </Reveal>
            <Reveal delay={200} as="ul" className="flex flex-col">
              {mentoria.forWhom.map((item) => (
                <li key={item} className="flex items-center gap-4 border-b border-foreground/15 py-4 text-[15px]">
                  <span className="size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </Reveal>
            <Reveal delay={300} className="flex flex-col gap-4 pt-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Formato, conteúdo, datas e investimento são apresentados diretamente pela equipe.
              </p>
              <a href={link} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.solid} self-start`}>
                Falar com a equipe pelo WhatsApp
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {mentoria.videos.length > 0 && (
        <section aria-labelledby="mentoria-videos" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-12">
              <h2 id="mentoria-videos" className="font-serif text-4xl font-light sm:text-5xl">
                Vídeos da mentoria
              </h2>
            </Reveal>
            <VideoGallery videos={mentoria.videos} forceMuted={false} />
          </div>
        </section>
      )}
    </article>
  )
}
