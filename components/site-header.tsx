'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useConsult } from '@/components/consult/consult-provider'
import { cn } from '@/lib/utils'

const nav = [
  { href: '/#sobre', label: 'O doutor' },
  { href: '/#procedimentos', label: 'Procedimentos' },
  { href: '/mentoria', label: 'Mentoria VIP' },
  { href: '/#clinica', label: 'Clínica' },
  { href: '/#contato', label: 'Contato' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { open } = useConsult()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[var(--ease-silk)]',
        scrolled || menuOpen
          ? 'border-b border-border/70 bg-background/95 shadow-sm backdrop-blur-md'
          : 'border-b border-border/70 bg-background/95',
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2" aria-label="Dr. Luís Fernando Andrade, página inicial">
          <span className="font-serif text-sm italic text-gold-deep">Dr.</span>
          <span className="font-serif text-xl tracking-wide sm:text-[1.35rem]">Luís Fernando Andrade</span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'link-underline pb-1 text-[13px] tracking-[0.12em] uppercase text-foreground/80 transition-colors hover:text-foreground',
                    item.href === '/mentoria' && 'text-gold-deep',
                    pathname === item.href && 'bg-[length:100%_1px] text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => open()}
            className="hidden h-11 items-center rounded-full bg-primary px-6 text-[13px] tracking-wide text-primary-foreground transition-colors duration-500 hover:bg-gold-deep sm:inline-flex"
          >
            Agendar consulta
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex size-11 items-center justify-center rounded-full text-foreground lg:hidden"
          >
            {menuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!menuOpen}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-background px-5 pb-10 pt-6 lg:hidden"
      >
        <nav aria-label="Menu móvel">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li
                key={item.href}
                className="animate-rise border-b border-border"
                style={{ '--delay': `${80 + i * 70}ms` } as CSSProperties}
              >
                <Link href={item.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between py-5 font-serif text-3xl">
                  {item.label}
                  <ArrowUpRight className="size-5 text-gold" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false)
            open()
          }}
          className="animate-rise mt-10 flex h-14 w-full items-center justify-center rounded-full bg-primary text-sm tracking-wide text-primary-foreground"
          style={{ '--delay': '480ms' } as CSSProperties}
        >
          Agendar consulta
        </button>
      </div>
    </header>
  )
}
