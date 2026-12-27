
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Mountain,
  Route,
  CalendarDays,
  CloudSun,
  ShieldCheck,
  Footprints,
  Hotel,
  Info,
  PhoneCall,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./kedarnath.css";

const highlights = [
  {
    icon: Mountain,
    title: "Himalayan Beauty",
    description:
      "Experience breathtaking mountain scenery and the peaceful atmosphere surrounding Kedarnath.",
  },
  {
    icon: Footprints,
    title: "Sacred Trek",
    description:
      "The final approach from Gaurikund is a mountain trek. Plan your fitness and travel arrangements accordingly.",
  },
  {
    icon: CloudSun,
    title: "Mountain Weather",
    description:
      "Weather can change quickly at high altitude. Carry suitable clothing and check forecasts before travelling.",
  },
  {
    icon: ShieldCheck,
    title: "Travel Preparation",
    description:
      "Check yatra registration, official advisories, health guidance and available transport arrangements.",
  },
];

const travelSteps = [
  {
    number: "01",
    title: "Reach Haridwar or Rishikesh",
    description:
      "Begin your journey from a convenient transport hub in Uttarakhand.",
  },
  {
    number: "02",
    title: "Travel towards Sonprayag",
    description:
      "Continue by road through the Himalayan region, subject to current road and weather conditions.",
  },
  {
    number: "03",
    title: "Reach Gaurikund",
    description:
      "Gaurikund is the starting point for the traditional Kedarnath trek.",
  },
  {
    number: "04",
    title: "Proceed to Kedarnath",
    description:
      "Complete the final approach by trekking or an officially authorised helicopter service, subject to availability.",
  },
];

const essentials = [
  "Complete the required yatra registration before travelling.",
  "Check official temple opening dates and darshan arrangements.",
  "Carry warm clothes, rain protection and comfortable trekking shoes.",
  "Consult a healthcare professional before undertaking strenuous high-altitude travel if needed.",
  "Check road conditions, weather alerts and official travel advisories.",
  "Book accommodation and authorised transport arrangements in advance.",
];

export default function KedarnathPage() {
  return (
    <main className="kedarnath-page">
      <PageHero
        eyebrow="CHAR DHAM YATRA • UTTARAKHAND"
        title="Kedarnath Yatra"
        description="Prepare for a memorable spiritual journey to the sacred Kedarnath shrine, surrounded by the majestic Himalayas."
      />

      {/* Introduction */}
      <section className="kedarnath-intro">
        <div className="kedarnath-container kedarnath-intro-grid">
          <div className="kedarnath-intro-content">
            <span className="kedarnath-eyebrow">
              <Mountain size={15} />
              THE ABODE OF LORD SHIVA
            </span>

            <h2>
              A sacred journey
              <span> into the Himalayas.</span>
            </h2>

            <p>
              Kedarnath is one of the most revered pilgrimage destinations
              in Uttarakhand. Located amidst the magnificent Garhwal
              Himalayas, the sacred temple attracts devotees seeking a
              spiritual experience in the mountains.
            </p>

            <p>
              The journey requires thoughtful planning because of its
              high-altitude setting, mountain roads and trekking route.
              Prepare ahead and check current official travel information.
            </p>

            <div className="kedarnath-location">
              <MapPin size={19} />
              <div>
                <strong>Kedarnath, Uttarakhand</strong>
                <span>Garhwal Himalayan Region, India</span>
              </div>
            </div>

            <Link href="/booking" className="kedarnath-primary-btn">
              Plan Your Yatra
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="kedarnath-feature-image">
            <Image
              src="/images/pilgrimage/kedarnath.jpg"
              alt="Kedarnath temple in the Himalayan mountains"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="kedarnath-feature-overlay" />

            <div className="kedarnath-image-caption">
              <span>01 / SACRED DESTINATION</span>
              <h3>Experience the divine Himalayas.</h3>
            </div>

            <div className="kedarnath-image-icon">
              <Mountain size={25} />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="kedarnath-highlights">
        <div className="kedarnath-container">
          <div className="kedarnath-section-heading">
            <span className="kedarnath-eyebrow">
              DISCOVER KEDARNATH
            </span>

            <h2>
              What makes this journey
              <span> special?</span>
            </h2>

            <p>
              Discover the important aspects of your Kedarnath pilgrimage
              before beginning your journey.
            </p>
          </div>

          <div className="kedarnath-highlight-grid">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article className="kedarnath-highlight-card" key={item.title}>
                  <div className="kedarnath-highlight-icon">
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
      <section className="kedarnath-route-section">
        <div className="kedarnath-container kedarnath-route-grid">
          <div className="kedarnath-route-image">
            <Image
              src="/images/pilgrimage/kedarnath-mountains.jpg"
              alt="Mountain landscape on the Kedarnath pilgrimage route"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="kedarnath-route-image-overlay" />

            <div className="kedarnath-route-image-label">
              <Route size={19} />
              <span>YOUR JOURNEY TO KEDARNATH</span>
            </div>
          </div>

          <div className="kedarnath-route-content">
            <span className="kedarnath-eyebrow">
              <Route size={15} />
              TRAVEL ROUTE
            </span>

            <h2>
              Know your route
              <span> before you go.</span>
            </h2>

            <p className="kedarnath-route-description">
              Plan your journey through the Himalayan region with a clear
              understanding of the road route and final approach.
            </p>

            <div className="kedarnath-timeline">
              {travelSteps.map((step) => (
                <div className="kedarnath-timeline-item" key={step.number}>
                  <div className="kedarnath-timeline-number">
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

      {/* Travel planning */}
      <section className="kedarnath-planning">
        <div className="kedarnath-container">
          <div className="kedarnath-section-heading">
            <span className="kedarnath-eyebrow">
              TRAVEL SMART
            </span>

            <h2>
              Prepare for a
              <span> comfortable yatra.</span>
            </h2>

            <p>
              A little preparation can make your mountain pilgrimage
              more organised and comfortable.
            </p>
          </div>

          <div className="kedarnath-planning-grid">
            <div className="kedarnath-planning-image">
              <Image
                src="/images/pilgrimage/kedarnath-yatra.jpg"
                alt="Pilgrims travelling through the Himalayan landscape"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>

            <div className="kedarnath-checklist">
              <h3>Yatra preparation checklist</h3>

              {essentials.map((item, index) => (
                <div className="kedarnath-check-item" key={index}>
                  <ShieldCheck size={19} />
                  <span>{item}</span>
                </div>
              ))}

              <Link href="/booking" className="kedarnath-text-link">
                Enquire about travel arrangements
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important information */}
      <section className="kedarnath-notice-section">
        <div className="kedarnath-container">
          <div className="kedarnath-notice">
            <div className="kedarnath-notice-icon">
              <Info size={25} />
            </div>

            <div className="kedarnath-notice-content">
              <h3>Important information for pilgrims</h3>

              <p>
                Temple schedules, registration requirements, road
                conditions, weather and helicopter operations may change.
                Always check official government and temple updates before
                departure. Helicopter services must be booked only through
                authorised channels and are subject to availability and
                operating conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="kedarnath-cta-section">
        <div className="kedarnath-container">
          <div className="kedarnath-cta">
            <div className="kedarnath-cta-content">
              <span>YOUR SPIRITUAL JOURNEY STARTS HERE</span>

              <h2>
                Ready for your
                <br />
                Kedarnath Yatra?
              </h2>

              <p>
                Connect with our team to enquire about travel planning,
                accommodation and journey arrangements.
              </p>

              <Link href="/booking" className="kedarnath-cta-btn">
                Plan Your Journey
                <ArrowUpRight size={19} />
              </Link>
            </div>

            <div className="kedarnath-cta-decoration">
              <Mountain size={125} strokeWidth={0.8} />
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
