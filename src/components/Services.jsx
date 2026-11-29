import { ArrowRight, House, Sparkles, KeyRound, Building2 } from 'lucide-react'

const services = [
  { title: 'Regular Home Cleaning', text: 'Routine cleaning for kitchens, bathrooms, living areas and the jobs that keep your home in order.', image: 'photo-1600607687939-ce8a6c25118c', Icon: House, alt: 'Clean, light-filled living room' },
  { title: 'Deep Cleaning', text: 'A more detailed clean for built-up dirt, overlooked corners or a home that needs a proper reset.', image: 'photo-1620626011761-996317b8d101', Icon: Sparkles, alt: 'Freshly cleaned modern bathroom' },
  { title: 'End of Tenancy Cleaning', text: 'A thorough clean before you hand back the keys or welcome new tenants into a property.', image: 'photo-1600566753086-00f18fb6b3ea', Icon: KeyRound, alt: 'Clean kitchen ready for a new tenant' },
  { title: 'Office Cleaning', text: 'Regular or one-off cleaning to help keep your workplace tidy and ready for the working day.', image: 'photo-1497366754035-f200968a6e72', Icon: Building2, alt: 'Clean shared office and meeting space' },
]

export function Services() {
  return <section id="services" className="bg-white px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div><p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">Cleaning services</p><h2 className="font-[family-name:Playfair_Display] text-3xl leading-tight text-[#26352B] md:text-4xl">Cleaning that fits your space.</h2></div>
        <p className="max-w-md text-sm leading-6 text-[#566158]">Choose the kind of clean you need. We’ll discuss the details and provide a clear quote before booking.</p>
      </div>
      <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ title, text, image, Icon, alt }) => <article key={title} className="border-b border-[#22C55E]/15 pb-6">
          <a href="#quote" aria-label={`Request a quote for ${title}`} className="relative mb-5 block overflow-hidden"><img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=82`} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover"/><span className="absolute bottom-0 left-0 grid h-11 w-11 place-items-center bg-[#22C55E] text-white"><Icon size={19} strokeWidth={1.7}/></span></a>
          <h3 className="text-lg font-semibold text-[#26352B]">{title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-[#566158]">{text}</p>
          <a href="#quote" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#22C55E] hover:underline">Ask about this service <ArrowRight size={15}/></a>
        </article>)}
      </div>
    </div>
  </section>
}
