import { ArrowRight } from 'lucide-react'

export function Hero() {
  return <section id="home" className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#22C55E] md:min-h-[640px]">
    <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2200&q=85" alt="A professional cleaner working in a bright home" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" fetchPriority="high"/>
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#173526]/65 via-[#173526]/35 to-[#173526]/5"/>
    <div className="mx-auto w-full max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="max-w-2xl text-white">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[.16em] text-white">Home and workplace cleaning in London</p>
        <h1 className="font-[family-name:Playfair_Display] text-4xl leading-[1.1] sm:text-5xl md:text-6xl">A cleaner home,<br className="hidden sm:block"/> without the hassle.</h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-white md:text-lg">From regular home cleaning to one-off deep cleans, we make it easier to keep your space clean and comfortable.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#quote" className="inline-flex items-center justify-center gap-3 rounded-md border border-white bg-white px-6 py-3.5 text-sm font-semibold text-[#22C55E] transition-colors hover:bg-[#F1F5F1]">Get a Quote <ArrowRight size={16}/></a>
          <a href="#services" className="inline-flex items-center justify-center border border-white/80 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">View Our Services</a>
        </div>
      </div>
    </div>
  </section>
}
