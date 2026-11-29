import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Intro, livingRoomBeforeAfter } from '../site/shared.jsx';

export default function About() {
  return (
    <section className="page-section about-layout">
      <img src={livingRoomBeforeAfter} alt="Living room shown before and after cleaning" loading="lazy" />
      <div>
        <Intro
          eyebrow="About MM Cleaning Co."
          title="Care you can feel in every room"
          text="We bring reliable, thoughtful cleaning to homes and workplaces across London."
        />
        <p>
          We listen to your priorities and agree the details before your first visit.
        </p>
        <p className="mt-4">
          We follow an agreed checklist, care for your belongings and keep you
          informed. Book a regular visit or a one-off clean to suit your week.
        </p>
        <p className="mt-4">
          We serve homes and workplaces across London. Share your priorities
          and we will suggest a suitable cleaning plan.
        </p>
        <div className="quote-banner mt-8 rounded-2xl px-6 py-10 text-center md:px-8">
          <h2 className="text-3xl font-semibold">Make your space feel its best.</h2>
          <p className="mx-auto mb-6 max-w-xl">
            Tell us what you need and we will help you choose the right clean.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link className="bubble-button" to="/quote">
              Get My Free Quote <ArrowRight size={16} />
            </Link>
            <Link className="button-light !border-[#173d3b]/40 !text-[#173d3b]" to="/services">
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

