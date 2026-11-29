import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, ImagePlus } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../config.js'

const fieldClass = 'mt-2 w-full border border-[#26352B]/25 bg-white px-3.5 py-3 text-sm text-[#242824] outline-none transition-colors placeholder:text-[#737D74] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/15'
const labelClass = 'block text-sm font-semibold text-[#26352B]'

export function QuoteForm() {
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [photos, setPhotos] = useState([])

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setError('Please complete the required fields and check your email address.')
      form.reportValidity()
      return
    }

    const data = Object.fromEntries(new FormData(form).entries())
    const photoDetails = photos.length ? photos.map(file => file.name).join(', ') : 'None'
    const message = [
      'Hello MAISON & MIST, I would like to request a cleaning quote.', '',
      `Name: ${data.name}`, `Phone: ${data.phone}`, `Email: ${data.email}`,
      `Postcode: ${data.postcode}`, `Property type: ${data.property}`, `Service: ${data.service}`,
      `Preferred date: ${data.date || 'Flexible'}`, `Additional details: ${data.details || 'None provided'}`,
      `Photos selected: ${photoDetails}`,
      ...(photos.length ? ['Please note: I will attach the selected photos in WhatsApp.'] : []),
    ].join('\n')

    setError('')
    setSubmitted(true)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return <section id="quote" className="bg-[#F4F5F0] px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">Get a quote</p>
        <h2 className="font-[family-name:Playfair_Display] text-3xl leading-tight text-[#26352B] md:text-4xl">Tell us what you need.</h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-[#566158]">Share a few details about your property and the cleaning you’re looking for. We’ll follow up to discuss the job and provide a quote.</p>
        <p className="mt-4 text-sm leading-6 text-[#566158]">Fields marked with * are required. The form opens a pre-filled WhatsApp message; it does not upload or store your information.</p>
      </div>

      <form onSubmit={handleSubmit} className="border-t-2 border-[#22C55E] bg-white p-5 sm:p-8" noValidate>
        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <label className={labelClass}>Full name *<input className={fieldClass} name="name" autoComplete="name" placeholder="Your name" required/></label>
          <label className={labelClass}>Phone number *<input className={fieldClass} type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" required/></label>
          <label className={labelClass}>Email address *<input className={fieldClass} type="email" name="email" autoComplete="email" placeholder="you@example.com" required/></label>
          <label className={labelClass}>Postcode *<input className={fieldClass} name="postcode" autoComplete="postal-code" placeholder="e.g. SW1A 1AA" required/></label>
          <label className={labelClass}>Property type *<select className={fieldClass} name="property" defaultValue="" required><option value="" disabled>Select a property type</option><option>Flat or apartment</option><option>House</option><option>Office or workplace</option><option>Other</option></select></label>
          <label className={labelClass}>Cleaning service *<select className={fieldClass} name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Regular home cleaning</option><option>Deep cleaning</option><option>End of tenancy cleaning</option><option>Office cleaning</option><option>Other / not sure</option></select></label>
          <label className={labelClass}>Preferred date <input className={fieldClass} type="date" name="date" min={new Date().toISOString().split('T')[0]}/></label>
          <label className={`${labelClass} sm:col-span-2`}>Additional details<textarea className={`${fieldClass} min-h-28 resize-y`} name="details" placeholder="Rooms to be cleaned, access details or anything else we should know" rows="4"/></label>
          <label className={`${labelClass} sm:col-span-2`}><span className="flex items-center gap-2"><ImagePlus size={17} className="text-[#22C55E]"/>Photos (optional)</span><input className={`${fieldClass} file:mr-4 file:border-0 file:bg-[#E8EEE8] file:px-3 file:py-2 file:text-sm file:font-semibold file:text-[#22C55E]`} type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple onChange={event => setPhotos(Array.from(event.target.files || []))}/><span className="mt-2 block text-xs font-normal leading-5 text-[#566158]">You can select kitchen, bathroom or other room photos. Attach them in WhatsApp after the message opens.</span>{photos.length > 0 && <span className="mt-2 block text-xs font-normal text-[#22C55E]">{photos.length} photo{photos.length === 1 ? '' : 's'} selected: {photos.map(file => file.name).join(', ')}</span>}</label>
        </div>
        <div aria-live="polite" className="mt-4 min-h-5 text-sm">{error && <p className="text-red-700">{error}</p>}{submitted && <p className="flex items-center gap-2 text-[#22C55E]"><CheckCircle2 size={16}/> Your enquiry is ready in WhatsApp. Review it and send to complete your request.</p>}</div>
        <button type="submit" className="mt-3 inline-flex items-center justify-center gap-2 rounded-md border border-[#22C55E] bg-[#22C55E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#315B43]">Send quote request <ArrowUpRight size={16}/></button>
      </form>
    </div>
  </section>
}
