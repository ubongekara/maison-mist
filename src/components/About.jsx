import { Check } from 'lucide-react'

const approach = ['Clear, agreed cleaning priorities', 'Flexible one-off and recurring visits', 'Care taken around your home and belongings']

export function About() {
  return <section id="about" className="bg-[#F4F5F0] px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85" alt="A tidy, light-filled home interior" loading="lazy" className="aspect-[4/3] w-full object-cover"/>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">About Maison & Mist</p>
        <h2 className="font-[family-name:Playfair_Display] text-3xl leading-tight text-[#26352B] md:text-4xl">A reliable clean, made simple.</h2>
        <p className="mt-5 text-base leading-7 text-[#566158]">We’re a London cleaning company offering practical help for busy homes and workplaces. Whether you need a regular visit, a one-off deep clean or help getting a property ready for its next chapter, we’ll work with you to agree what needs doing.</p>
        <p className="mt-4 text-base leading-7 text-[#566158]">From the first enquiry to the last room on the list, our aim is to make booking straightforward and the cleaning thorough.</p>
        <ul className="mt-6 space-y-3">{approach.map(item => <li key={item} className="flex items-start gap-3 text-sm text-[#26352B]"><Check size={17} className="mt-0.5 shrink-0 text-[#22C55E]"/>{item}</li>)}</ul>
        <a href="#quote" className="mt-7 inline-flex items-center rounded-md border border-[#22C55E] px-5 py-3 text-sm font-semibold text-[#22C55E] transition-colors hover:bg-[#22C55E] hover:text-white">Talk to us about your clean</a>
      </div>
    </div>
  </section>
}
