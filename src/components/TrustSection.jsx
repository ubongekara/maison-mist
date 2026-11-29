import { Home, Building2, CalendarDays, MapPin } from 'lucide-react'

const points = [
  { Icon: Home, title: 'Domestic and commercial' },
  { Icon: Building2, title: 'One-off and regular cleans' },
  { Icon: CalendarDays, title: 'Quote before booking' },
  { Icon: MapPin, title: 'London and nearby areas' },
]

export function TrustSection() {
  return <section id="trust" className="border-y border-[#22C55E]/10 bg-[#F5F6F1]">
    <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#22C55E]/10 px-5 md:grid-cols-4 md:divide-y-0 md:px-10">
      {points.map(({ Icon, title }) => <div key={title} className="flex items-center gap-3 px-3 py-5 md:justify-center md:py-6">
        <Icon size={20} strokeWidth={1.7} className="shrink-0 text-[#22C55E}"/>
        <span className="text-xs font-semibold text-[#26352B] sm:text-sm">{title}</span>
      </div>)}
    </div>
  </section>
}
