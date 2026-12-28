import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { ConsultButton } from '@/components/consult/consult-button'
import { buttonStyles } from '@/lib/button-styles'
import { contact, portraits, whatsappLink } from '@/lib/site-data'

export function ContactCta() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative overflow-hidden bg-card">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
        <div className="flex flex-col justify-center gap-8 px-5 py-20 sm:px-8 sm:py-28 lg:col-span-7 lg:pr-16">
          <Reveal>
            <p className="kicker">Agendamento</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 id="contato-title" className="font-serif text-5xl font-light leading-[1] text-balance sm:text-6xl lg:text-7xl">
              Comece pela <em className="text-gold-deep">consulta.</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="max-w-[54ch] text-base leading-relaxed text-muted-foreground">
              O Dr. Luís Fernando consulta o seu caso e te diz com franqueza o que é indicado. O procedimento vem
              depois, só se fizer sentido para você. Como o atendimento é individual, ele abre poucos horários por
              semana.
            </p>
          </Reveal>
          <Reveal delay={300} className="flex flex-col gap-3 sm:flex-row">
            <ConsultButton>Responder o questionário</ConsultButton>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonStyles.outline}>
              WhatsApp direto
            </a>
          </Reveal>
          <Reveal delay={400} as="dl" className="grid gap-6 border-t border-foreground/15 pt-8 text-sm sm:grid-cols-3">
            <div className="flex flex-col gap-1">
              <dt className="text-xs uppercase tracking-[0.2em] text-gold-deep">WhatsApp</dt>
              <dd>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5">
                  {contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs uppercase tracking-[0.2em] text-gold-deep">Instagram</dt>
              <dd>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5">
                  {contact.instagramHandle}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs uppercase tracking-[0.2em] text-gold-deep">Facebook</dt>
              <dd>
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5">
                  {contact.instagramHandle}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs uppercase tracking-[0.2em] text-gold-deep">Atendimento</dt>
              <dd className="leading-relaxed">Seg. a sex., 9h às 19h · Sáb., 9h às 13h</dd>
            </div>
          </Reveal>
        </div>
        <Reveal variant="image" className="relative min-h-[28rem] overflow-hidden lg:col-span-5 lg:min-h-full">
          <Image
            src={portraits.contact.src || '/placeholder.svg'}
            alt={portraits.contact.alt}
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover object-[50%_30%]"
          />
        </Reveal>
      </div>
    </section>
  )
}
