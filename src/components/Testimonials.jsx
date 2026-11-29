import { Quote } from 'lucide-react'

const quotes = [
  ['“The flat was left spotless and the whole booking was easy to arrange.”', 'A. W.', 'Home cleaning'],
  ['“They were thorough and worked around our opening hours. We were pleased with the result.”', 'J. R.', 'Office cleaning'],
  ['“A really helpful end-of-tenancy clean. The place felt ready for its next tenants.”', 'S. M.', 'End of tenancy'],
]

export function Testimonials() {
  return <section id="reviews" className="bg-[#F4F5F0] px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">Customer feedback</p><h2 className="font-[family-name:Playfair_Display] text-3xl text-[#26352B] md:text-4xl">What customers say.</h2></div><p className="max-w-md text-xs leading-5 text-[#6F786F]">Example review copy for the website layout. Replace with genuine customer feedback before launch.</p></div>
      <div className="grid gap-6 md:grid-cols-3">{quotes.map(([quote, person, service]) => <figure key={person} className="border-t-2 border-[#22C55E] bg-white px-5 py-6 md:px-6">
        <Quote size={18} strokeWidth={1.7} className="text-[#22C55E]"/><blockquote className="mt-4 text-base leading-7 text-[#26352B]">{quote}</blockquote>
        <figcaption className="mt-5 border-t border-[#22C55E]/10 pt-4"><span className="block text-sm font-semibold text-[#26352B]">{person}</span><span className="mt-1 block text-xs text-[#6F786F]">{service}</span></figcaption>
      </figure>)}</div>
    </div>
  </section>
}
