import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import { ConsultProvider } from '@/components/consult/consult-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Dr. Luís Fernando Andrade · Harmonização orofacial e estética facial · São Paulo',
    template: '%s · Dr. Luís Fernando Andrade',
  },
  description:
    'Ciência, precisão e naturalidade. Harmonização orofacial, estética regenerativa e odontologia estética com planejamento individualizado. Blefaro Peel, preenchimento labial, lentes em resina e peelings químicos com o Dr. Luís Fernando Andrade, no Jardim Paulista, São Paulo.',
  openGraph: {
    title: 'Dr. Luís Fernando Andrade · Estética facial com naturalidade',
    description:
      'Cirurgião-dentista especialista em harmonização orofacial e estética facial. Jardim Paulista, São Paulo.',
    images: ['/images/doutor/retrato-branco-sorriso.jpg'],
    locale: 'pt_BR',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#faf6ef',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jost.variable} bg-background`}>
      <body className="font-sans antialiased">
        <ConsultProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
          >
            Pular para o conteúdo
          </a>
          <SiteHeader />
          <main id="conteudo">{children}</main>
          <SiteFooter />
        </ConsultProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
