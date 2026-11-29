import { ClipboardList, MessageCircle, CalendarCheck } from 'lucide-react'

const steps = [
  { Icon: ClipboardList, title: 'Tell us what needs doing', text: 'Share your postcode, the type of property and the clean you have in mind.' },
  { Icon: MessageCircle, title: 'Get a clear quote', text: 'We’ll follow up to confirm the details and agree a price before you book.' },
  { Icon: CalendarCheck, title: 'Choose a time', text: 'Pick a suitable date and we’ll take care of the cleaning.' },
]

export function HowItWorks() {
  return <section id="how-it-works" className="bg-[#22C55E] px-5 py-16 text-white md:px-10 md:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10"><p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#D8E2D8]">Booking is straightforward</p><h2 className="font-[family-name:Playfair_Display] text-3xl md:text-4xl">Three steps to a cleaner space.</h2></div>
      <div className="grid gap-8 md:grid-cols-3 md:gap-10">{steps.map(({ Icon, title, text }, index) => <article key={title} className="border-t border-white/30 pt-5">
        <div className="flex items-center justify-between"><Icon size={22} strokeWidth={1.7} className="text-[#D8E2D8]"/><span className="text-xs font-semibold text-white/70">0{index + 1}</span></div>
        <h3 className="mt-5 text-lg font-semibold">{title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-white/85">{text}</p>
      </article>)}</div>
    </div>
  </section>
}
