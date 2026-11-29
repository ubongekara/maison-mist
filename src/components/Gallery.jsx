const photos = [
  ['photo-1581578731548-c64695cc6952', 'Cleaner working on a kitchen surface', 'Cleaner at work'],
  ['photo-1600566753086-00f18fb6b3ea', 'Freshly cleaned kitchen worktops', 'Kitchen'],
  ['photo-1600607687939-ce8a6c25118c', 'Bright living room with tidy furnishings', 'Living room'],
  ['photo-1620626011761-996317b8d101', 'Clean, modern bathroom and basin', 'Bathroom'],
  ['photo-1600607687920-4e2a09cf159d', 'Clean, neutral home interior', 'Home interior'],
  ['photo-1497366754035-f200968a6e72', 'Tidy, sunlit office and meeting space', 'Workplace'],
]

export function Gallery() {
  return <section id="portfolio" className="bg-white px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#22C55E]">Portfolio</p><h2 className="font-[family-name:Playfair_Display] text-3xl text-[#26352B] md:text-4xl">A look at the spaces we clean.</h2></div><p className="max-w-md text-sm leading-6 text-[#566158]">A few examples of the homes and workspaces we help keep in good order.</p></div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">{photos.map(([image, alt, label], index) => <figure key={image} className={`${index === 0 ? 'col-span-2 md:col-span-3 md:row-span-2' : index === 4 ? 'col-span-2 md:col-span-2' : 'col-span-1 md:col-span-1'}`}>
        <img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=1100&q=82`} alt={alt} loading="lazy" className={`w-full object-cover ${index === 0 ? 'aspect-[4/3] md:h-[400px]' : 'aspect-[4/3]'}`}/><figcaption className="mt-2 text-xs font-medium text-[#566158]">{label}</figcaption>
      </figure>)}</div>
      <p className="mt-5 text-xs text-[#6F786F]">Photography shown is illustrative. Replace with Maison & Mist project images as work is completed.</p>
    </div>
  </section>
}
