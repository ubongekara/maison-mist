import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Intro, ServiceCards, services } from '../site/shared.jsx';

export default function Services() {
  return (
    <section className="page-section">
      <Intro
        eyebrow="Our services"
        title="A little care goes a long way"
        text="Flexible cleaning for homes and workplaces."
      />
      <p className="mb-8 max-w-3xl text-base leading-7 text-[#4a6662]">
        We agree your priorities before we begin. Choose weekly, fortnightly,
        monthly or one-off visits.
      </p>
      <ServiceCards />
      <section className="steps">
        <h2>Easy from the very first conversation</h2>
        <div>
          <article>
            <b>01</b>
            <h3>Tell us what you need</h3>
            <p>
              Tell us about your property, rooms and priorities. Photos are welcome.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Receive your quote</h3>
            <p>
              We will send an estimate based on your space and chosen service.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Enjoy your fresh space</h3>
            <p>
              We follow the agreed plan and leave your space fresh and tidy.
            </p>
          </article>
        </div>
      </section>
      <div className="quote-banner mt-12 rounded-2xl px-6 py-12 text-center md:px-10">
        <h2 className="text-3xl font-semibold">Tell us what your space needs.</h2>
        <p className="mx-auto mb-6 max-w-xl">
          Request a free, no-obligation quote. We will be in touch soon.
        </p>
        <Link className="bubble-button" to="/quote">
          Get My Free Quote <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

