export function BeforeAfter() {
  return <section className="bg-white px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">A closer look</p>
          <h2 className="font-[family-name:Playfair_Display] text-3xl leading-tight text-[#26352B] md:text-4xl">The difference is in the details.</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#566158]">A proper clean helps make everyday spaces feel ready to use again.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <figure>
          <div className="relative overflow-hidden"><img src="https://images.stroistyle.com/posts/095683-ochen-griaznaia-kukhnia-7.jpg" alt="A kitchen after cooking, with dishes and food left on the worktop" loading="lazy" className="aspect-[16/9] w-full object-cover"/><span className="absolute bottom-3 left-3 bg-white px-3 py-1.5 text-xs font-semibold text-[#26352B]">Before</span></div>
          <figcaption className="mt-3 text-sm font-medium text-[#26352B]">A busy kitchen, ready for a reset</figcaption>
        </figure>
        <figure>
          <div className="relative overflow-hidden"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85" alt="A bright, clean kitchen with clear counters" loading="lazy" className="aspect-[16/9] w-full object-cover"/><span className="absolute bottom-3 left-3 bg-[#22C55E] px-3 py-1.5 text-xs font-semibold text-white">After</span></div>
          <figcaption className="mt-3 text-sm font-medium text-[#26352B]">Clear surfaces and a fresh start</figcaption>
        </figure>
      </div>
      <p className="mt-4 text-xs text-[#6F786F]">Illustrative photographs. We’ll replace these with genuine project photos when available.</p>
    </div>
  </section>
}
