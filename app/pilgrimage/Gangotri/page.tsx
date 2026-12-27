
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Mountain,
  Route,
  ShieldCheck,
  CloudSun,
  Footprints,
  Info,
  Landmark,
  CalendarCheck,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./do-dham.css";

const destinations = [
  {
    number: "01",
    title: "Kedarnath Dham",
    subtitle: "The Sacred Abode of Lord Shiva",
    description:
      "Discover the revered Kedarnath Temple, surrounded by magnificent Himalayan peaks. The final approach from Gaurikund involves a mountain trek or an authorised helicopter service.",
    image: "/images/pilgrimage/kedarnath.jpg",
    slug: "kedarnath",
  },
  {
    number: "02",
    title: "Badrinath Dham",
    subtitle: "The Sacred Abode of Lord Vishnu",
    description:
      "Seek blessings at Badrinath Temple, nestled in the beautiful Garhwal Himalayas near the banks of the Alaknanda River.",
    image: "/images/pilgrimage/badrinath.jpg",
    slug: "badrinath",
  },
];

const benefits = [
  {
    icon: Mountain,
    title: "Himalayan Experience",
    description:
      "Explore two of Uttarakhand's most revered pilgrimage destinations amid beautiful mountain landscapes.",
  },
  {
    icon: Route,
    title: "Journey Planning",
    description:
      "Understand the road journey, important stops and final approach to both sacred destinations.",
  },
  {
    icon: ShieldCheck,
    title: "Travel Preparation",
    description:
      "Check registration requirements, official advisories and available transport arrangements.",
  },
  {
    icon: CloudSun,
    title: "Weather Awareness",
    description:
      "Prepare for changing mountain weather and high-altitude travel conditions.",
  },
];

const routeSteps = [
  {
    number: "01",
    title: "Arrival in Uttarakhand",
    description:
      "Begin your journey from Haridwar, Rishikesh or another suitable starting point.",
  },
  {
    number: "02",
    title: "Kedarnath Yatra",
    description:
      "Travel towards Gaurikund and continue to Kedarnath by trek or authorised helicopter service, subject to availability.",
  },
  {
    number: "03",
    title: "Journey towards Badrinath",
    description:
      "Continue through the Himalayan road network towards Badrinath, depending on current road and weather conditions.",
  },
  {
    number: "04",
    title: "Badrinath Darshan",
    description:
      "Visit the sacred Badrinath Temple according to the prevailing temple schedule and local arrangements.",
  },
];

const checklist = [
  "Complete the required yatra registration before departure.",
  "Check official temple opening dates and darshan timings.",
  "Confirm road conditions and weather advisories.",
  "Carry warm clothing, rain protection and comfortable footwear.",
  "Plan accommodation and transport in advance.",
  "Keep essential medicines and valid identification documents.",
];

export default function DoDhamPage() {
  return (
    <main className="do-dham-page">
      <PageHero
        eyebrow="PILGRIMAGE • UTTARAKHAND"
        title="Do Dham Yatra"
        description="Experience the spiritual journey to Kedarnath and Badrinath, two of Uttarakhand's most sacred Himalayan pilgrimage destinations."
      />

      {/* Introduction */}
      <section className="do-dham-intro">
        <div className="do-dham-container do-dham-intro-grid">
          <div className="do-dham-intro-content">
            <span className="do-dham-eyebrow">
              <Landmark size={16} />
              TWO SACRED DESTINATIONS
            </span>

            <h2>
              A journey of devotion
              <span> through the Himalayas.</span>
            </h2>

            <p>
              The Do Dham Yatra takes pilgrims to the sacred temples of
              Kedarnath and Badrinath in Uttarakhand. Surrounded by the
              magnificent Garhwal Himalayas, these destinations offer a
              memorable spiritual and cultural experience.
            </p>

            <p>
              Thoughtful planning is important for this mountain journey.
              Road conditions, weather, registration requirements and
              temple schedules should be checked before departure.
            </p>

            <div className="do-dham-location">
              <MapPin size={20} />
              <div>
                <strong>Kedarnath &amp; Badrinath</strong>
                <span>Garhwal Himalayas, Uttarakhand, India</span>
              </div>
            </div>

            <Link href="/booking" className="do-dham-primary-btn">
              Plan Your Do Dham Yatra
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="do-dham-feature-image">
            <Image
              src="/images/pilgrimage/do-dham.jpg"
              alt="Himalayan pilgrimage landscape in Uttarakhand"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="do-dham-feature-overlay" />

            <div className="do-dham-feature-caption">
              <span>YOUR SPIRITUAL JOURNEY</span>
              <h3>Two Dhams. One memorable journey.</h3>
            </div>

            <div className="do-dham-feature-icon">
              <Mountain size={26} />
            </div>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="do-dham-destinations">
        <div className="do-dham-container">
          <div className="do-dham-section-heading">
            <span className="do-dham-eyebrow">
              EXPLORE THE DESTINATIONS
            </span>

            <h2>
              Discover the two
              <span> sacred Dhams.</span>
            </h2>

            <p>
              Select a destination to explore its details, spiritual
              significance and travel information.
            </p>
          </div>

          <div className="do-dham-destination-grid">
            {destinations.map((destination) => (
              <article
                className="do-dham-destination-card"
                key={destination.slug}
              >
                <Link
                  href={`/pilgrimage/${destination.slug}`}
                  className="do-dham-card-image"
                  aria-label={`Explore ${destination.title}`}
                >
                  <Image
                    src={destination.image}
                    alt={destination.title}
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />

                  <span className="do-dham-card-number">
                    {destination.number}
                  </span>

                  <span className="do-dham-card-location">
                    <MapPin size={14} />
                    Uttarakhand, India
                  </span>
                </Link>

                <div className="do-dham-card-content">
                  <span className="do-dham-card-label">
                    SACRED PILGRIMAGE
                  </span>

                  <h3>{destination.title}</h3>
                  <h4>{destination.subtitle}</h4>

                  <p>{destination.description}</p>

                  <Link
                    href={`/pilgrimage/${destination.slug}`}
                    className="do-dham-explore-btn"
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

      {/* Benefits */}
      <section className="do-dham-highlights">
        <div className="do-dham-container">
          <div className="do-dham-section-heading">
            <span className="do-dham-eyebrow">
              PLAN WITH CONFIDENCE
            </span>

            <h2>
              Make your pilgrimage
              <span> well prepared.</span>
            </h2>

            <p>
              A few important things to consider before beginning your
              Do Dham journey.
            </p>
          </div>

          <div className="do-dham-highlight-grid">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="do-dham-highlight-card"
                  key={item.title}
                >
                  <div className="do-dham-highlight-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey route */}
      <section className="do-dham-route">
        <div className="do-dham-container do-dham-route-grid">
          <div className="do-dham-route-image">
            <Image
              src="/images/pilgrimage/do-dham-route.jpg"
              alt="Mountain road through the Uttarakhand Himalayas"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="do-dham-route-image-overlay" />

            <div className="do-dham-route-image-label">
              <Route size={19} />
              <span>YOUR DO DHAM JOURNEY</span>
            </div>
          </div>

          <div className="do-dham-route-content">
            <span className="do-dham-eyebrow">
              <Route size={16} />
              JOURNEY OVERVIEW
            </span>

            <h2>
              Explore the route
              <span> step by step.</span>
            </h2>

            <p className="do-dham-route-description">
              Your Do Dham itinerary can be planned according to your
              starting point, travel dates and current local conditions.
              The route below is an overview, not a fixed schedule.
            </p>

            <div className="do-dham-timeline">
              {routeSteps.map((step) => (
                <div className="do-dham-timeline-item" key={step.number}>
                  <div className="do-dham-timeline-number">
                    {step.number}
                  </div>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preparation checklist */}
      <section className="do-dham-planning">
        <div className="do-dham-container">
          <div className="do-dham-section-heading">
            <span className="do-dham-eyebrow">
              <CalendarCheck size={15} />
              BEFORE YOU TRAVEL
            </span>

            <h2>
              Your Do Dham
              <span> preparation checklist.</span>
            </h2>

            <p>
              Keep these essential travel preparations in mind for a
              smoother pilgrimage.
            </p>
          </div>

          <div className="do-dham-planning-grid">
            <div className="do-dham-planning-image">
              <Image
                src="/images/pilgrimage/do-dham-travel.jpg"
                alt="Beautiful Himalayan landscape in Uttarakhand"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>

            <div className="do-dham-checklist">
              <h3>Important things to remember</h3>

              {checklist.map((item) => (
                <div className="do-dham-check-item" key={item}>
                  <ShieldCheck size={19} />
                  <span>{item}</span>
                </div>
              ))}

              <Link href="/booking" className="do-dham-text-link">
                Enquire about your journey
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important information */}
      <section className="do-dham-notice-section">
        <div className="do-dham-container">
          <div className="do-dham-notice">
            <div className="do-dham-notice-icon">
              <Info size={25} />
            </div>

            <div>
              <h3>Important travel information</h3>
              <p>
                Temple opening dates, registration requirements, road
                conditions, weather and transport availability can change.
                Check official government and temple advisories before
                travelling. Kedarnath's final approach from Gaurikund is
                by trek or an authorised helicopter service, subject to
                availability and operating conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="do-dham-cta-section">
        <div className="do-dham-container">
          <div className="do-dham-cta">
            <div className="do-dham-cta-content">
              <span>YOUR PILGRIMAGE STARTS HERE</span>

              <h2>
                Ready for your
                <br />
                Do Dham Yatra?
              </h2>

              <p>
                Connect with our team to enquire about travel planning,
                accommodation and journey arrangements.
              </p>

              <Link href="/booking" className="do-dham-cta-btn">
                Plan Your Journey
                <ArrowUpRight size={19} />
              </Link>
            </div>

            <div className="do-dham-cta-decoration">
              <Mountain size={130} strokeWidth={0.8} />
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
