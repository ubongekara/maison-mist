import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  ['What types of cleaning do you offer?', 'We offer regular home cleaning, one-off deep cleaning, end of tenancy cleaning and office cleaning. Tell us what you need and we can confirm the right service.'],
  ['Do I need to provide cleaning products?', 'Let us know what you already have and any product preferences when you request a quote. We’ll confirm what is needed before the visit.'],
  ['Can I book a one-off clean?', 'Yes. You can request a one-off deep clean or end of tenancy clean without setting up a regular schedule.'],
  ['How do I get a quote?', 'Complete the enquiry form with your postcode, property type and service. It opens a pre-filled WhatsApp message so you can send the details directly.'],
  ['Can I arrange regular cleaning?', 'Yes. Include how often you would like a visit in the enquiry form and we’ll discuss a schedule that suits you.'],
]

export function FAQ() {
  const [active, setActive] = useState(null)
  return <section id="faqs" className="bg-white px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
      <div><p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">FAQs</p><h2 className="font-[family-name:Playfair_Display] text-3xl text-[#26352B] md:text-4xl">A few common questions.</h2><p className="mt-4 text-sm leading-6 text-[#566158]">Need to check something else? <a href="#contact" className="font-semibold text-[#22C55E] underline underline-offset-4">Get in touch.</a></p></div>
      <div className="border-t border-[#22C55E]/20">{faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#22C55E]/20">
        <h3><button type="button" onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index} aria-controls={`faq-answer-${index}`} className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-semibold text-[#26352B]">{question}<ChevronDown size={18} className={`shrink-0 text-[#22C55E] transition-transform ${active === index ? 'rotate-180' : ''}`}/></button></h3>
        {active === index && <div id={`faq-answer-${index}`} className="pb-5 pr-10 text-sm leading-6 text-[#566158]">{answer}</div>}
      </div>)}</div>
    </div>
  </section>
}
