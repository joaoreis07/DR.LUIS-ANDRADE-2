import { Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { faq } from '@/lib/site-data'

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Reveal>
            <p className="kicker">Dúvidas</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 id="faq-title" className="font-serif text-4xl font-light leading-[1.05] text-balance sm:text-5xl">
              Perguntas frequentes
            </h2>
          </Reveal>
        </div>
        <Reveal delay={150} className="flex flex-col lg:col-span-8">
          {faq.map((item) => (
            <details key={item.q} className="group border-b border-border first:border-t">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-serif text-xl leading-snug transition-colors hover:text-gold-deep sm:text-2xl">
                {item.q}
                <Plus
                  className="size-5 shrink-0 text-gold-deep transition-transform duration-500 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <div className="faq-answer">
                <p className="overflow-hidden pr-10 text-[15px] leading-relaxed text-muted-foreground">
                  <span className="block pb-6">{item.a}</span>
                </p>
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
