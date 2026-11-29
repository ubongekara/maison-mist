import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Intro, services } from '../site/shared.jsx';

export default function Quote() {
  function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const message = [...values.entries()]
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
    window.open(
      `https://wa.me/447700900123?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <section className="page-section">
      <Intro
        eyebrow="Let’s get started"
        title="Request a cleaning quote"
        text="Share a few details and we will prepare your quote."
      />
      <form className="quote-form" onSubmit={submit}>
        <label>
          Your name
          <input
            name="Name"
            required
            autoComplete="name"
            placeholder="Your name"
          />
        </label>
        <label>
          Email address
          <input
            name="Email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
        <label>
          Phone number
          <input
            name="Phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your number"
          />
        </label>
        <label>
          Service
          <select name="Service" defaultValue="" required>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.title}>{service.title}</option>
            ))}
          </select>
        </label>
        <label className="wide">
          Tell us about your space
          <textarea
            name="Details"
            rows="4"
            placeholder="Rooms, timing, or anything else we should know"
          />
        </label>
        <button className="bubble-button" type="submit">
          Send enquiry <ArrowRight size={16} />
        </button>
        <p>
          Submitting opens WhatsApp with your enquiry. This demo form does not
          store your information.
        </p>
      </form>
    </section>
  );
}

