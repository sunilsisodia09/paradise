
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Mountain,
  ShieldCheck,
  Route,
  Info,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./char-dham.css";

const dhams = [
  {
    number: "01",
    title: "Yamunotri Dham",
    description:
      "Visit the sacred source of River Yamuna, surrounded by the beautiful Garhwal Himalayas.",
    image: "/images/pilgrimage/yamunotri.jpg",
    slug: "yamunotri",
    subtitle: "Origin of River Yamuna",
  },
  {
    number: "02",
    title: "Gangotri Dham",
    description:
      "Experience the spiritual atmosphere of Gangotri, one of the most revered pilgrimage destinations.",
    image: "/images/pilgrimage/gangotri.jpg",
    slug: "gangotri",
    subtitle: "Origin of River Ganga",
  },
  {
    number: "03",
    title: "Kedarnath Dham",
    description:
      "Seek blessings at the sacred shrine of Lord Shiva, nestled among magnificent Himalayan peaks.",
    image: "/images/pilgrimage/kedarnath.jpg",
    slug: "kedarnath",
    subtitle: "Abode of Lord Shiva",
  },
  {
    number: "04",
    title: "Badrinath Dham",
    description:
      "Discover the sacred temple of Lord Vishnu in the magnificent Himalayan region.",
    image: "/images/pilgrimage/badrinath.jpg",
    slug: "badrinath",
    subtitle: "Abode of Lord Vishnu",
  },
];

const preparation = [
  "Complete the required Char Dham Yatra registration.",
  "Check official temple opening dates and darshan schedules.",
  "Confirm mountain road conditions and weather advisories.",
  "Carry warm clothing, comfortable footwear and rain protection.",
  "Arrange accommodation and transport in advance.",
  "Keep identification documents and essential medicines.",
];

export default function CharDhamPage() {
  return (
    <main className="char-dham-page">
      <PageHero
        eyebrow="PILGRIMAGE • UTTARAKHAND"
        title="Char Dham Yatra"
        description="Explore the traditional four-shrine pilgrimage circuit of Uttarakhand — Yamunotri, Gangotri, Kedarnath and Badrinath."
      />

      {/* Introduction */}
      <section className="char-dham-intro">
        <div className="char-dham-container char-dham-intro-grid">
          <div className="char-dham-intro-content">
            <span className="char-dham-eyebrow">
              <Mountain size={16} />
              THE FOUR SACRED DHAMS
            </span>

            <h2>
              A spiritual journey
              <span> through Uttarakhand.</span>
            </h2>

            <p>
              The Char Dham Yatra is a traditional pilgrimage through four
              sacred destinations in the Garhwal Himalayas: Yamunotri,
              Gangotri, Kedarnath and Badrinath.
            </p>

            <p>
              Each destination offers a unique spiritual experience amid
              beautiful mountain landscapes. Plan your journey carefully
              and stay updated with official travel information.
            </p>

            <div className="char-dham-location">
              <MapPin size={20} />
              <div>
                <strong>Garhwal Himalayas</strong>
                <span>Uttarakhand, India</span>
              </div>
            </div>

            <Link href="/booking" className="char-dham-primary-btn">
              Plan Your Char Dham Yatra
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="char-dham-feature-image">
            <Image
              src="/images/pilgrimage/char-dham.jpg"
              alt="Himalayan landscape of Uttarakhand"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="char-dham-feature-overlay" />

            <div className="char-dham-feature-caption">
              <span>FOUR SACRED DESTINATIONS</span>
              <h3>One memorable journey of faith.</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Four dham cards */}
      <section className="char-dham-destinations">
        <div className="char-dham-container">
          <div className="char-dham-section-heading">
            <span className="char-dham-eyebrow">
              EXPLORE THE FOUR DHAMS
            </span>

            <h2>
              Discover your
              <span> sacred destinations.</span>
            </h2>

            <p>
              Explore each holy shrine and learn more about its
              significance and travel arrangements.
            </p>
          </div>

          <div className="char-dham-grid">
            {dhams.map((dham) => (
              <article className="char-dham-card" key={dham.slug}>
                <div className="char-dham-card-image">
                  <Image
                    src={dham.image}
                    alt={dham.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  <div className="char-dham-card-overlay" />

                  <span className="char-dham-card-number">
                    {dham.number}
                  </span>

                  <span className="char-dham-card-location">
                    <MapPin size={13} />
                    Uttarakhand, India
                  </span>
                </div>

                <div className="char-dham-card-content">
                  <span className="char-dham-card-label">
                    SACRED PILGRIMAGE
                  </span>

                  <h3>{dham.title}</h3>
                  <h4>{dham.subtitle}</h4>

                  <p>{dham.description}</p>

                  <Link
                    href={`/pilgrimage/${dham.slug}`}
                    className="char-dham-explore-btn"
                  >
                    Explore Destination
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Planning section */}
      <section className="char-dham-planning">
        <div className="char-dham-container">
          <div className="char-dham-section-heading">
            <span className="char-dham-eyebrow">
              PLAN YOUR JOURNEY
            </span>

            <h2>
              Prepare for a
              <span> comfortable yatra.</span>
            </h2>

            <p>
              Keep these important travel preparations in mind before
              starting your pilgrimage.
            </p>
          </div>

          <div className="char-dham-planning-grid">
            <div className="char-dham-planning-image">
              <Image
                src="/images/pilgrimage/char-dham-route.jpg"
                alt="Mountain road in Uttarakhand"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>

            <div className="char-dham-checklist">
              <h3>Yatra preparation checklist</h3>

              {preparation.map((item, index) => (
                <div className="char-dham-check-item" key={index}>
                  <ShieldCheck size={19} />
                  <span>{item}</span>
                </div>
              ))}

              <Link href="/booking" className="char-dham-text-link">
                Enquire about travel arrangements
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important information */}
      <section className="char-dham-notice-section">
        <div className="char-dham-container">
          <div className="char-dham-notice">
            <div className="char-dham-notice-icon">
              <Info size={25} />
            </div>

            <div>
              <h3>Important information for pilgrims</h3>
              <p>
                Temple schedules, registration rules, mountain weather,
                road conditions and transport availability can change.
                Check official government and temple advisories before
                departure. The final approach to Kedarnath from Gaurikund
                is by trek or an authorised helicopter service, subject
                to availability and operating conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="char-dham-cta-section">
        <div className="char-dham-container">
          <div className="char-dham-cta">
            <div className="char-dham-cta-content">
              <span>YOUR SPIRITUAL JOURNEY STARTS HERE</span>

              <h2>
                Begin your
                <br />
                Char Dham Yatra.
              </h2>

              <p>
                Contact our team to enquire about travel planning,
                accommodation and journey arrangements.
              </p>

              <Link href="/booking" className="char-dham-cta-btn">
                Plan Your Journey
                <ArrowUpRight size={19} />
              </Link>
            </div>

            <div className="char-dham-cta-decoration">
              <Mountain size={130} strokeWidth={0.8} />
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
