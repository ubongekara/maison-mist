import {
  ArrowRight,
  Brush,
  Building2,
  Check,
  Heart,
  Home as HomeIcon,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import heroImage from "./assets/heroimg.jpg";
import bathroomBeforeAfter from "./assets/after cleaning.jpg";
import sofaBeforeAfter from "./assets/after clenin.jpg";
import livingRoomBeforeAfter from "./assets/after clening.jpg";
import toiletCleaning from "./assets/cleaning.jpg";
import sinkCleaning from "./assets/cleaning1.jpg";
import kitchenCleaning from "./assets/cleaning2.jpg";
import officeCleaning from "./assets/officecleaning.jpg";
import mmLogo from "./assets/mm-logo.svg";

const Link = ({ to, children, ...props }) => (
  <a href={to} {...props}>
    {children}
  </a>
);
const services = [
  {
    title: "Regular Home Cleaning",
    text: "Reliable weekly, fortnightly or monthly cleaning for a fresh, tidy home.",
    image: livingRoomBeforeAfter,
    icon: HomeIcon,
  },
  {
    title: "Deep Cleaning",
    text: "A thorough clean for the rooms that need extra attention.",
    image: kitchenCleaning,
    icon: Sparkles,
  },
  {
    title: "End of Tenancy",
    text: "A detailed move-out clean, ready for the next occupants.",
    image: toiletCleaning,
    icon: Brush,
  },
  {
    title: "Office Cleaning",
    text: "Reliable workplace cleaning arranged around your team.",
    image: officeCleaning,
    icon: Building2,
  },
];
const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["FAQs", "/faqs"],
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dce5de] bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3.5 md:gap-5 md:px-8">
        <Link
          className="brand !mr-auto flex shrink-0 items-center gap-2 !text-[14px] !tracking-[-.04em] text-[#183c2b] sm:!text-[17px]"
          to="/"
          aria-label="MM Cleaning Co. home"
        >
          <img className="h-9 w-10 shrink-0 object-contain sm:h-10 sm:w-12" src={mmLogo} alt="" />
          <span className="!text-[#183c2b]">
            MM CLEANING<small>Cleaning Co.</small>
          </span>
        </Link>
        <nav
          className="hidden items-center gap-6 text-sm font-semibold text-[#30443a] lg:flex"
          aria-label="Main navigation"
        >
          {links.map(([label, path]) => (
            <Link
              className="transition-colors hover:text-[#16A34A]"
              key={path}
              to={path}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          className="bubble-button inline-flex min-h-8 shrink-0 gap-1 whitespace-nowrap px-2 py-1.5 text-xs sm:min-h-12 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm"
          to="/quote"
        >
          <span className="sm:hidden">Request a Quote</span>
          <span className="hidden sm:inline">Request a Quote</span>
          <ArrowRight className="hidden sm:block" size={15} />
        </Link>
        <details className="group relative ml-0 lg:hidden">
          <summary
            className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full text-[#22C55E] transition-colors hover:bg-[#eef3ee] [&::-webkit-details-marker]:hidden"
            aria-label="Open navigation"
          >
            <Menu size={23} />
          </summary>
          <nav
            className="absolute right-0 top-[calc(100%+12px)] z-50 hidden w-[min(88vw,360px)] flex-col rounded-xl border border-[#dce5de] bg-white p-3 shadow-xl group-open:flex"
            aria-label="Mobile navigation"
          >
            {links.map(([label, path]) => (
              <Link
                className="rounded-lg px-4 py-3 text-sm font-semibold text-[#26352b] hover:bg-[#f3f6f3]"
                key={path}
                to={path}
              >
                {label}
              </Link>
            ))}
            <Link className="bubble-button mt-2" to="/quote">
              Request a Quote <ArrowRight size={16} />
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer !block !bg-[#173d3b] !px-5 !py-12 text-[#f0fdf4] md:!px-10 md:!py-14">
      <div className="footer-main mx-auto !grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:!grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr] lg:gap-12">
        <div className="footer-about">
          <Link
            className="brand flex items-center gap-2.5 !tracking-[-.035em] text-white"
            to="/"
            aria-label="MM Cleaning Co. home"
          >
            <img className="h-10 w-12 shrink-0 object-contain" src={mmLogo} alt="" />
            <span className="!text-white">
              MM CLEANING<small>Cleaning Co.</small>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#c4ded8]">
            Thoughtful home and workplace cleaning across London and nearby
            areas. Reliable visits, careful details and a fresh feeling every
            time.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold text-white">Explore</h2>
          <nav className="footer-links !flex !flex-col !items-start !gap-3 text-sm text-[#d6e7e2]">
            {links.map(([label, path]) => (
              <Link className="hover:text-white" key={path} to={path}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold text-white">Our services</h2>
          <nav className="footer-links !flex !flex-col !items-start !gap-3 text-sm text-[#d6e7e2]">
            {services.map(({ title }) => (
              <Link className="hover:text-white" key={title} to="/services">
                {title}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-contact">
          <h2 className="mb-4 text-sm font-bold text-white">Get in touch</h2>
          <div className="flex flex-col gap-3 text-sm text-[#d6e7e2]">
            <a
              className="flex items-center gap-2 hover:text-white"
              href="tel:+442079460123"
            >
              <Phone size={16} /> +44 20 7946 0123
            </a>
            <a
              className="flex items-center gap-2 hover:text-white"
              href="mailto:hello@maisonandmist.example"
            >
              <Mail size={16} /> hello@maisonandmist.example
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={16} /> London &amp; nearby areas
            </span>
          </div>
          <small className="mt-3 block text-xs text-[#b8d5cf]">
            Demo contact details
          </small>
        </div>
      </div>
      <div className="footer-bottom mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/15 pt-5 text-xs text-[#b8d5cf] sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} MM Cleaning Co.</span>
        <span>Thoughtful cleaning, made simple.</span>
      </div>
    </footer>
  );
}

function Intro({ eyebrow, title, text }) {
  return (
    <div className="page-intro">
      <span>{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  );
}

function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map(({ title, text, image: src, icon: Icon }) => (
        <article className="service-card" key={title}>
          <img
            src={src}
            alt={`${title} in a bright, clean interior`}
            loading="lazy"
          />
          <div className="service-copy">
            <span className="icon-badge">
              <Icon size={20} />
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
            <Link to="/quote">
              Get a quote <ArrowRight size={15} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function Reviews() {
  const reviews = [
    [
      "The flat felt so calm and fresh when I got home. Such care in the little details.",
      "Amelia R.",
      "Regular home clean",
    ],
    [
      "Booking was easy, the team arrived on time and the kitchen looks wonderful.",
      "James T.",
      "Deep clean",
    ],
    [
      "Reliable, friendly and thorough. Our office feels brighter after every visit.",
      "Sophie L.",
      "Office cleaning",
    ],
  ];
  return (
    <section className="reviews-section bg-[#ffffff] px-5 py-16 md:px-10 md:py-20">
      <div className="section-wrap mx-auto max-w-7xl">
        <Intro
          eyebrow="Kind words"
          title="A fresh feeling, every time"
          text="A few examples of the feedback we value."
        />
        <div className="review-grid grid gap-5 md:grid-cols-3">
          {reviews.map(([quote, name, service]) => (
            <figure
              className="review-card rounded-xl border-t-2 border-[#22C55E] bg-white px-6 py-6 shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
              key={name}
            >
              <div
                className="review-stars flex gap-1 text-[#f5a623]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={15} fill="currentColor" />
                ))}
              </div>
              <blockquote className="my-5 text-[15px] leading-7 text-[#30443a]">
                “{quote}”
              </blockquote>
              <figcaption className="flex flex-col gap-1 border-t border-[#e5ebe5] pt-4">
                <strong className="text-sm text-[#26352b]">{name}</strong>
                <span className="text-xs text-[#647167]">{service}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  return (
    <section className="before-after-section bg-white px-5 py-16 md:px-10 md:py-20">
      <div className="section-wrap mx-auto max-w-7xl">
        <Intro
          eyebrow="The difference is in the details"
          title="A little refresh can change everything"
          text="See the difference a careful clean can make."
        />
        <div className="before-after-grid mx-auto max-w-2xl">
          <img className="h-auto w-full rounded-xl object-contain" src={bathroomBeforeAfter} alt="One bathroom shown before cleaning on the left and after cleaning on the right" loading="lazy" />
        </div>
        <p className="demo-caption mt-4 text-xs text-[#6f786f]">
          The same bathroom before and after cleaning.
        </p>
      </div>
    </section>
  );
}

function Home() {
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

function Services() {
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

function About() {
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

function Gallery() {
  const images = [
    [bathroomBeforeAfter, "Bathroom before and after cleaning"],
    [sofaBeforeAfter, "Sofa before and after upholstery cleaning"],
    [livingRoomBeforeAfter, "Living room before and after cleaning"],
    [toiletCleaning, "Cleaner washing a bathroom floor"],
    [sinkCleaning, "Sink being scrubbed during a clean"],
    [kitchenCleaning, "Kitchen prepared for a detailed clean"],
  ];
  return (
    <>
      <section className="page-section">
        <Intro
          eyebrow="Room to breathe"
          title="The beauty of a fresh space"
          text="A fresh space makes a difference."
        />
        <div className="gallery-grid">
          {images.map(([photo, alt]) => (
            <img
              key={photo}
              src={photo}
              alt={alt}
              loading="lazy"
            />
          ))}
        </div>
      </section>
      <BeforeAfter />
    </>
  );
}

const faqs = [
  [
    "What cleaning services do you offer?",
    "We clean homes, offices and end-of-tenancy properties, with regular or deep-clean options.",
  ],
  [
    "Do I need to provide cleaning supplies?",
    "We can bring the supplies. Let us know if you have preferred products or care instructions.",
  ],
  [
    "Can I book a one-time deep clean?",
    "Yes. Book a one-time deep clean whenever your space needs extra attention.",
  ],
  [
    "How do I receive a quote?",
    "Send your details through the quote form and we will follow up with an estimate.",
  ],
  [
    "Do you offer regular cleaning schedules?",
    "Weekly, fortnightly and monthly visits are available in selected areas.",
  ],
];
function FAQ() {
  return (
    <section className="page-section">
      <Intro
        eyebrow="A few helpful answers"
        title="Questions, answered"
        text="Have a question? Get in touch."
      />
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Quote() {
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

export default function AppPages() {
  const path = window.location.pathname;
  const pages = {
    "/": <Home />,
    "/services": <Services />,
    "/about": <About />,
    "/gallery": <Gallery />,
    "/faqs": <FAQ />,
    "/quote": <Quote />,
  };
  return (
    <>
      <Header />
      <main className="min-h-[70vh]">{pages[path] || <Home />}</main>
      <Footer />
    </>
  );
}
