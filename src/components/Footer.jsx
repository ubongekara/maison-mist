import { CONTACT_EMAIL, CONTACT_PHONE, SERVICE_AREA } from '../config.js'

const links = [['Services', 'services'], ['About', 'about'], ['Portfolio', 'portfolio'], ['Reviews', 'reviews'], ['FAQs', 'faqs'], ['Contact', 'contact']]

export function Footer() {
  return <footer className="bg-[#22C55E] px-5 py-10 text-white md:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-8 border-b border-white/20 pb-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div><a href="#home" className="text-lg font-bold tracking-[.08em]">MAISON & MIST</a><p className="mt-1 text-[10px] font-medium uppercase tracking-[.18em] text-white/70">Cleaning Co.</p><p className="mt-4 max-w-sm text-sm leading-6 text-white/85">Home and workplace cleaning in London. Get in touch to discuss your space and request a quote.</p></div>
        <div><h2 className="mb-4 text-sm font-semibold">Quick links</h2><ul className="grid grid-cols-2 gap-x-4 gap-y-2">{links.map(([label, id]) => <li key={id}><a href={`#${id}`} className="text-sm text-white/80 hover:text-white hover:underline">{label}</a></li>)}</ul></div>
        <div><h2 className="mb-4 text-sm font-semibold">Contact details</h2><a href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, '')}`} className="block text-sm text-white/85 hover:underline">{CONTACT_PHONE}</a><a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 block break-all text-sm text-white/85 hover:underline">{CONTACT_EMAIL}</a><p className="mt-2 text-sm text-white/85">{SERVICE_AREA}</p></div>
      </div>
      <div className="flex flex-col justify-between gap-2 pt-5 text-xs text-white/70 sm:flex-row"><p>© {new Date().getFullYear()} MAISON & MIST Cleaning Co.</p><p>Contact details shown are placeholders for this demo.</p></div>
    </div>
  </footer>
}
