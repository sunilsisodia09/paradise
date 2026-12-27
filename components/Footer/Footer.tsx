
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  Plane,
  Instagram,
  Facebook,
  Youtube,
  Compass,
  Globe2,
  ShieldCheck,
  Clock3,
} from "lucide-react";

import { company } from "@/data/company";
import "./Footer.css";

const exploreLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  { label: "Pilgrimage Tours", href: "/pilgrimage" },
  { label: "Travel Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Flight Bookings", href: "/services/flights" },
  { label: "Hotel Bookings", href: "/services/hotels" },
  { label: "Visa Assistance", href: "/services/visa-assistance" },
  { label: "Cab & Transfers", href: "/services/cab-transfers" },
  { label: "Charter Bookings", href: "/services/charter-bookings" },
  { label: "Travel Insurance", href: "/services/travel-insurance" },
];

const pilgrimageLinks = [
  { label: "Char Dham Yatra", href: "/pilgrimage/char-dham" },
  { label: "Do Dham Yatra", href: "/pilgrimage/do-dham" },
  { label: "Kedarnath Tour", href: "/pilgrimage/kedarnath" },
  { label: "Badrinath Tour", href: "/pilgrimage/badrinath" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const phoneDigits = company.phone.replace(/\D/g, "");

  const whatsappLink = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
        "Hello Travel Paradise, I would like to plan a trip."
      )}`
    : "/contact";

  return (
    <footer className="tp-footer">
      {/* Top CTA */}
      <div className="tp-footer-cta">
        <div className="tp-footer-cta-content">
          <div className="tp-footer-cta-copy">
            <span className="tp-footer-eyebrow">
              <Compass size={15} />
              YOUR NEXT ADVENTURE AWAITS
            </span>

            <h2>
              The world is waiting.
              <br />
              <span>Where will you go next?</span>
            </h2>

            <p>
              Discover beautiful destinations, unforgettable experiences
              and journeys designed around you.
            </p>
          </div>

          <Link href="/booking" className="tp-footer-cta-button">
            Plan Your Journey
            <ArrowUpRight size={19} />
          </Link>

          <div className="tp-footer-plane-decoration">
            <Plane size={115} strokeWidth={0.8} />
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="tp-footer-main">
        <div className="tp-footer-container">
          <div className="tp-footer-grid">
            {/* Brand */}
            <div className="tp-footer-brand-column">
              <Link href="/" className="tp-footer-brand">
                <span className="tp-footer-brand-icon">
                  <Plane size={25} />
                </span>

                <span className="tp-footer-brand-text">
                  <strong>{company.name}</strong>
                  <small>JOURNEYS MADE MEMORABLE</small>
                </span>
              </Link>

              <p className="tp-footer-description">
                {company.description}
              </p>

              <div className="tp-footer-brand-promise">
                <span>
                  <Globe2 size={17} />
                  Explore More
                </span>

                <span>
                  <ShieldCheck size={17} />
                  Travel With Confidence
                </span>
              </div>

              <div className="tp-footer-socials">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>

                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>

            {/* Explore */}
            <div className="tp-footer-links-column">
              <h3>Explore</h3>
              <span className="tp-footer-heading-line" />

              <div className="tp-footer-link-list">
                {exploreLinks.map((item) => (
                  <Link href={item.href} key={item.label}>
                    <ArrowUpRight size={13} />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="tp-footer-links-column">
              <h3>Our Services</h3>
              <span className="tp-footer-heading-line" />

              <div className="tp-footer-link-list">
                {serviceLinks.map((item) => (
                  <Link href={item.href} key={item.label}>
                    <ArrowUpRight size={13} />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Pilgrimage */}
            <div className="tp-footer-links-column">
              <h3>Pilgrimage Tours</h3>
              <span className="tp-footer-heading-line" />

              <div className="tp-footer-link-list">
                {pilgrimageLinks.map((item) => (
                  <Link href={item.href} key={item.label}>
                    <ArrowUpRight size={13} />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="tp-footer-contact-column">
              <h3>Get In Touch</h3>
              <span className="tp-footer-heading-line" />

              <div className="tp-footer-contact-list">
                <div className="tp-footer-contact-item">
                  <span className="tp-footer-contact-icon">
                    <MapPin size={18} />
                  </span>

                  <div>
                    <small>OUR LOCATION</small>
                    <p>{company.address}</p>
                  </div>
                </div>

                <a
                  href={`mailto:${company.email}`}
                  className="tp-footer-contact-item"
                >
                  <span className="tp-footer-contact-icon">
                    <Mail size={18} />
                  </span>

                  <div>
                    <small>EMAIL US</small>
                    <p>{company.email}</p>
                  </div>
                </a>

                <a
                  href={phoneDigits ? `tel:${phoneDigits}` : "/contact"}
                  className="tp-footer-contact-item"
                >
                  <span className="tp-footer-contact-icon">
                    <Phone size={18} />
                  </span>

                  <div>
                    <small>CALL US</small>
                    <p>{company.phone}</p>
                  </div>
                </a>
              </div>

              <Link
                href={whatsappLink}
                target={phoneDigits ? "_blank" : undefined}
                className="tp-footer-whatsapp"
              >
                Chat With Our Travel Expert
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          {/* Bottom Travel Strip */}
          <div className="tp-footer-travel-strip">
            <div>
              <Plane size={18} />
              <span>JOURNEYS MADE MEMORABLE</span>
            </div>

            <span>Discover. Explore. Experience.</span>

            <div>
              <Clock3 size={17} />
              <span>Your Journey Starts Here</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="tp-footer-bottom">
            <p>
              © {currentYear} <strong>{company.name}</strong>.
              All rights reserved.
            </p>

            <div className="tp-footer-legal-links">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-and-conditions">
                Terms & Conditions
              </Link>
              <Link href="/cancellation-policy">
                Cancellation Policy
              </Link>
            </div>

            <p className="tp-footer-made">
              Made for travellers <span>♥</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
