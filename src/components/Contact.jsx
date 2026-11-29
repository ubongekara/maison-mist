import { Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT_EMAIL, CONTACT_PHONE, SERVICE_AREA } from '../config.js'

export function Contact() {
  return <section id="contact" className="bg-[#F4F5F0] px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
      <div><p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">Contact</p><h2 className="font-[family-name:Playfair_Display] text-3xl text-[#26352B] md:text-4xl">Have a question before you book?</h2><p className="mt-4 max-w-2xl text-sm leading-6 text-[#566158]">Get in touch and tell us what you need. We’ll help you work out the right service and arrange a quote.</p>
        <div className="mt-6 flex flex-col gap-4 text-sm text-[#26352B] sm:flex-row sm:flex-wrap sm:gap-6">
          <a href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-2 hover:underline"><Phone size={16} className="text-[#22C55E]"/>{CONTACT_PHONE}</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 hover:underline"><Mail size={16} className="text-[#22C55E]"/>{CONTACT_EMAIL}</a>
          <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-[#22C55E]"/>{SERVICE_AREA}</span>
        </div>
      </div>
      <a href="#quote" className="inline-flex items-center justify-center rounded-md border border-[#22C55E] bg-[#22C55E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#315B43]">Request a quote</a>
    </div>
  </section>
}
