import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { ConsultButton } from '@/components/consult/consult-button'
import { approachSteps, portraits } from '@/lib/site-data'

export function Approach() {
  return (
    <section id="abordagem" aria-labelledby="abordagem-title" className="bg-card py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="kicker">A abordagem</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="abordagem-title" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
                Aqui o procedimento começa por uma <em className="text-gold-deep">consulta.</em>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="max-w-[56ch] text-base leading-relaxed text-muted-foreground">
                Para quem quer fazer um procedimento e sair com a mesma cara, só que melhor. Sem exagero, sem padrão de
                fábrica, sem escolher pelo primeiro preço que aparece.
              </p>
            </Reveal>
          </div>

          <ol className="flex flex-col">
            {approachSteps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={i * 120}
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-foreground/15 py-7 sm:grid-cols-[5rem_1fr]"
              >
                <span className="font-serif text-3xl font-light italic text-gold-deep sm:text-4xl" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem]">{step.title}</h3>
                  <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal>
            <ConsultButton>Começar pela consulta</ConsultButton>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal variant="image" className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={portraits.approach.src || '/placeholder.svg'}
                alt={portraits.approach.alt}
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover object-[50%_25%]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
