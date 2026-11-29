import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [['Services', 'services'], ['About', 'about'], ['Portfolio', 'portfolio'], ['Reviews', 'reviews'], ['FAQs', 'faqs']]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-50 border-b border-[#22C55E]/15 bg-white shadow-sm">
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 antialiased md:px-10" aria-label="Main navigation">
      <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#22C55E] font-[family-name:DM_Sans] text-lg font-semibold text-white">M</span>
        <span className="leading-tight"><span className="block text-[14px] font-extrabold tracking-[.1em] text-[#1D3828]">MAISON <span className="text-[#22C55E]">&</span> MIST</span><span className="mt-1 block text-[9px] font-semibold tracking-[.16em] text-[#52665A]">CLEANING CO.</span></span>
      </a>
      <div className="hidden items-center gap-8 lg:flex">{links.map(([label, id]) => <a key={id} href={`#${id}`} className="text-sm font-semibold text-[#26352B] transition-colors duration-200 hover:text-[#22C55E]">{label}</a>)}</div>
      <a href="#quote" className="hidden items-center rounded-md border-2 border-[#22C55E] bg-[#22C55E] px-6 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#315B43] sm:inline-flex">Get a Quote <ArrowUpRight size={15} className="ml-2"/></a>
      <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full text-[#22C55E] transition-colors hover:bg-[#EEF3EE] lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X size={23}/> : <Menu size={23}/>}</button>
    </nav>
    {open && <div className="border-t border-[#22C55E]/10 bg-white px-5 py-4 lg:hidden"><div className="mx-auto flex max-w-7xl flex-col">{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-[#22C55E]/10 py-3 text-sm font-semibold text-[#26352B]">{label}</a>)}<a href="#quote" onClick={() => setOpen(false)} className="mt-4 rounded-md border-2 border-[#22C55E] bg-[#22C55E] px-5 py-3 text-center text-sm font-bold text-white">Get a Quote</a></div></div>}
  </header>
}
