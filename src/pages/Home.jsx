import { Link } from 'react-router-dom';
import { ArrowRight, Check, Heart, Sparkles } from 'lucide-react';
import { heroImage, Intro, ServiceCards, BeforeAfter, Reviews } from '../site/shared.jsx';

export default function Home() {
  return (
    <>
      <section className="hero relative overflow-hidden">
        <img className="absolute inset-0 h-full w-full object-cover object-[center_45%]" src={heroImage} alt="Cleaner carefully wiping a kitchen counter" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#173d3b]/80 via-[#173d3b]/45 to-transparent" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <i className="absolute left-[8%] top-[24%] h-3 w-3 animate-pulse rounded-full border border-white/70 bg-white/20" />
          <i className="absolute left-[54%] top-[18%] h-5 w-5 animate-bounce rounded-full border border-white/50 bg-white/10 [animation-duration:8s]" />
          <i className="absolute left-[77%] top-[65%] h-2.5 w-2.5 animate-pulse rounded-full border border-white/70 bg-white/20 [animation-delay:1s]" />
          <i className="absolute left-[42%] top-[78%] h-4 w-4 animate-bounce rounded-full border border-white/50 bg-white/10 [animation-duration:10s]" />
        </div>
        <div className="hero-copy relative z-10">
          <h1>A cleaner home, on a schedule that works for you.</h1>
          <p>
            Regular home cleaning and one-off deep cleans across London.
          </p>
          <div className="button-row">
            <Link className="bubble-button" to="/quote">
              Request a Quote <ArrowRight size={16} />
            </Link>
            <Link className="button-light" to="/services">
              Explore our services
            </Link>
          </div>
          <div className="trust-row">
            <span>
              <Check /> Reliable visits
            </span>
            <span>
              <Sparkles /> Thoughtful detail
            </span>
            <span>
              <Heart /> Care for your space
            </span>
          </div>
        </div>
      </section>
      <section className="page-section">
        <Intro
          eyebrow="Cleaning services"
          title="A service for every space"
          text="Regular home, deep, end of tenancy and office cleaning."
        />
        <ServiceCards />
        <div className="center-action">
          <Link className="bubble-button" to="/services">
            See all services <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <BeforeAfter />
      <Reviews />
      <section className="quote-banner relative isolate overflow-hidden px-5 py-16 md:py-20">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[12%] top-[20%] z-0 h-5 w-5 animate-bounce rounded-full border border-[#22C55E]/30 bg-white/55 [animation-duration:7s]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[14%] top-[30%] z-0 h-3 w-3 animate-bounce rounded-full border border-[#22C55E]/35 bg-white/60 [animation-duration:8s] [animation-delay:1s]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[12%] right-[28%] z-0 h-4 w-4 animate-bounce rounded-full border border-[#22C55E]/30 bg-white/50 [animation-duration:9s] [animation-delay:2s]"
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <h2 className="mb-4">Ready for a space that feels new?</h2>
          <p className="mx-auto mb-8 max-w-xl">
            Tell us what you need and we will send a tailored quote.
          </p>
          <Link className="bubble-button" to="/quote">
            Request a Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

