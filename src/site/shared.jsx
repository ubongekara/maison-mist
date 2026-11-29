import { Link } from 'react-router-dom';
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
import heroImage from "../assets/heroimg.jpg";
import bathroomBeforeAfter from "../assets/after cleaning.jpg";
import sofaBeforeAfter from "../assets/after clenin.jpg";
import livingRoomBeforeAfter from "../assets/after clening.jpg";
import toiletCleaning from "../assets/cleaning.jpg";
import sinkCleaning from "../assets/cleaning1.jpg";
import kitchenCleaning from "../assets/cleaning2.jpg";
import officeCleaning from "../assets/officecleaning.jpg";
import mmLogo from "../assets/mm-logo.svg";

export { heroImage, bathroomBeforeAfter, sofaBeforeAfter, livingRoomBeforeAfter, toiletCleaning, sinkCleaning, kitchenCleaning };
export const services = [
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

export function Header() {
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

export function Footer() {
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

export function Intro({ eyebrow, title, text }) {
  return (
    <div className="page-intro">
      <span>{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  );
}

export function ServiceCards() {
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

export function Reviews() {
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

export function BeforeAfter() {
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

