import { Hero } from '@/components/home/hero'
import { About } from '@/components/home/about'
import { Approach } from '@/components/home/approach'
import { ProceduresIndex } from '@/components/home/procedures-index'
import { MentoriaHighlight } from '@/components/home/mentoria-highlight'
import { Clinic } from '@/components/home/clinic'
import { Testimonials } from '@/components/home/testimonials'
import { Faq } from '@/components/home/faq'
import { ContactCta } from '@/components/home/contact-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Approach />
      <ProceduresIndex />
      <MentoriaHighlight />
      <Clinic />
      <Testimonials />
      <Faq />
      <ContactCta />
    </>
  )
}
