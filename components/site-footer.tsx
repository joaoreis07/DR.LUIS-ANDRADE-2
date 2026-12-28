import Link from 'next/link'
import { contact, doctor, procedures, whatsappLink } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-5">
          <p className="flex items-baseline gap-2">
            <span className="font-serif text-base italic text-gold-deep">Dr.</span>
            <span className="font-serif text-3xl">Luís Fernando Andrade</span>
          </p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {`${doctor.role} · ${doctor.specialty}`}
          </p>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {`${doctor.cro} · Responsável técnico: ${doctor.name}`}
          </p>
        </div>

        <nav aria-label="Procedimentos" className="md:col-span-3">
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-gold-deep">Procedimentos</p>
          <ul className="flex flex-col gap-2.5">
            {procedures.map((item) => (
              <li key={item.slug}>
                <Link href={`/procedimentos/${item.slug}`} className="link-underline pb-0.5 text-sm">
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/mentoria" className="link-underline pb-0.5 text-sm">
                Mentoria VIP
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-2.5 text-sm md:col-span-4">
          <p className="mb-1.5 text-xs uppercase tracking-[0.24em] text-gold-deep">Contato</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline self-start pb-0.5">
            {`WhatsApp ${contact.phoneDisplay}`}
          </a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="link-underline self-start pb-0.5">
            {`Instagram ${contact.instagramHandle}`}
          </a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="link-underline self-start pb-0.5">
            {`Facebook ${contact.instagramHandle}`}
          </a>
          <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline self-start pb-0.5 leading-relaxed">
            {`${contact.address}, ${contact.district}`}
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:justify-between sm:px-8">
          <p>{`© ${new Date().getFullYear()} ${contact.company} · CNPJ ${contact.cnpj}`}</p>
          <p>Resultados variam conforme cada caso e avaliação individual.</p>
        </div>
      </div>
    </footer>
  )
}
