
import Image from "next/image";
import Link from "next/link";
import {
  Mountain,
  MapPin,
  CalendarDays,
  CloudSun,
  ShieldCheck,
  ArrowUpRight,
  Route,
  Church,
  Info,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./badrinath.css";

const highlights = [
  {
    icon: Church,
    title: "Badrinath Temple",
    description:
      "Visit the sacred Shri Badrinath Temple, dedicated to Lord Vishnu.",
  },
  {
    icon: Mountain,
    title: "Himalayan Setting",
    description:
      "Experience the beautiful mountain scenery of the Garhwal Himalayas.",
  },
  {
    icon: Route,
    title: "Yatra Planning",
    description:
      "Explore route options, accommodation and transportation arrangements.",
  },
  {
    icon: CloudSun,
    title: "Weather Awareness",
    description:
      "Prepare for changing mountain weather and varying temperatures.",
  },
];

const essentials = [
  "Check current temple opening dates and darshan arrangements.",
  "Verify applicable registration and identification requirements.",
  "Check road conditions and weather advisories before departure.",
  "Book accommodation and transport in advance where possible.",
  "Carry suitable warm clothing and essential medicines.",
];

export default function BadrinathPage() {
  return (
    <main className="badrinath-page">
      <PageHero
        eyebrow="PILGRIMAGE • UTTARAKHAND"
        title="Badrinath Yatra"
        description="Discover a sacred Himalayan journey to Badrinath, surrounded by the majestic beauty of the Garhwal mountains."
      />

      {/* INTRODUCTION */}
      <section className="badrinath-intro">
        <div className="badrinath-container">
          <div className="badrinath-intro-grid">
            <div className="badrinath-intro-content">
              <span className="badrinath-eyebrow">
                <span />
                A SACRED HIMALAYAN JOURNEY
              </span>

              <h2>
                Find peace in the heart of the
                <span> Himalayas.</span>
              </h2>

              <p>
                Badrinath is one of the most revered pilgrimage
                destinations in Uttarakhand. Situated along the
                Alaknanda River, this sacred destination attracts
                devotees and travellers seeking a meaningful
                spiritual experience.
              </p>

              <p>
                Plan your journey with attention to travel dates,
                accommodation, mountain road conditions and
                applicable pilgrimage arrangements.
              </p>

              <div className="badrinath-intro-actions">
                <Link
                  href="/booking"
                  className="badrinath-primary-btn"
                >
                  Plan Your Yatra
                  <ArrowUpRight size={18} />
                </Link>

                <span className="badrinath-location">
                  <MapPin size={16} />
                  Chamoli, Uttarakhand
                </span>
              </div>
            </div>

            <div className="badrinath-feature-image">
              <Image
                src="/images/pilgrimage/badrinath.jpg"
                alt="Badrinath Temple surrounded by Himalayan mountains"
                fill
                priority
                sizes="(max-width: 850px) 100vw, 50vw"
              />

              <div className="badrinath-image-overlay" />

              <div className="badrinath-image-caption">
                <span>DIVINE DESTINATION</span>
                <h3>Badrinath Dham</h3>
                <p>Uttarakhand, India</p>
              </div>

              <div className="badrinath-image-badge">
                <Mountain size={19} />
                <span>GARHWAL HIMALAYAS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="badrinath-highlights">
        <div className="badrinath-container">
          <div className="badrinath-section-heading">
            <span className="badrinath-eyebrow">
              EXPLORE BADRINATH
            </span>

            <h2>
              Experience the beauty of
              <span> Badrinath Dham.</span>
            </h2>

            <p>
              Discover the spiritual significance and natural
              surroundings that make this destination special.
            </p>
          </div>

          <div className="badrinath-highlights-grid">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="badrinath-highlight-card"
                  key={item.title}
                >
                  <div className="badrinath-highlight-top">
                    <div className="badrinath-highlight-icon">
                      <Icon size={25} />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="badrinath-card-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRAVEL INFORMATION */}
      <section className="badrinath-travel">
        <div className="badrinath-container">
          <div className="badrinath-travel-grid">
            <div className="badrinath-travel-image">
              <Image
                src="/images/pilgrimage/badrinath-mountains.jpg"
                alt="Mountain landscape in the Badrinath region"
                fill
                sizes="(max-width: 850px) 100vw, 45vw"
              />

              <div className="badrinath-travel-image-label">
                <Mountain size={18} />
                <span>JOURNEY THROUGH THE HIMALAYAS</span>
              </div>
            </div>

            <div className="badrinath-travel-content">
              <span className="badrinath-eyebrow">
                PLAN BEFORE YOU TRAVEL
              </span>

              <h2>
                Prepare for a comfortable
                <span> yatra.</span>
              </h2>

              <p>
                Mountain travel requires careful preparation.
                Conditions may change depending on weather,
                road access and official pilgrimage arrangements.
              </p>

              <div className="badrinath-essential-list">
                {essentials.map((item, index) => (
                  <div
                    className="badrinath-essential-item"
                    key={index}
                  >
                    <ShieldCheck size={19} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/booking"
                className="badrinath-text-link"
              >
                Enquire About Your Journey
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="badrinath-notice">
        <div className="badrinath-container">
          <div className="badrinath-notice-card">
            <div className="badrinath-notice-icon">
              <Info size={26} />
            </div>

            <div>
              <h3>Important Yatra Information</h3>

              <p>
                Temple schedules, registration rules, road access,
                weather conditions and transport availability can
                change. Verify current information through official
                Uttarakhand government and pilgrimage authorities
                before travelling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="badrinath-final-cta">
        <div className="badrinath-container">
          <div className="badrinath-final-content">
            <span>YOUR SPIRITUAL JOURNEY STARTS HERE</span>

            <h2>
              Make your Badrinath Yatra memorable.
            </h2>

            <p>
              Connect with Travel Paradise to discuss your
              pilgrimage travel requirements and planning.
            </p>
          </div>

          <Link
            href="/booking"
            className="badrinath-final-btn"
          >
            Plan Your Badrinath Trip
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
