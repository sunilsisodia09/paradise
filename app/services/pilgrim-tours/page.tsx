"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mountain,
  MapPin,
  CalendarDays,
  Users,
  ShieldCheck,
  Headset,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Route,
  Heart,
  Landmark,
  Sparkles,
  Clock,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./pilgrim-tours.css";

const pilgrimageTypes = [
  {
    icon: Mountain,
    title: "Char Dham Yatra",
    description:
      "Explore a pilgrimage journey covering Yamunotri, Gangotri, Kedarnath and Badrinath.",
    tag: "Uttarakhand",
    href: "/pilgrimage/char-dham",
  },
  {
    icon: Landmark,
    title: "Do Dham Yatra",
    description:
      "Plan a spiritual journey to the sacred destinations of Kedarnath and Badrinath.",
    tag: "Sacred Himalayan journey",
    href: "/pilgrimage/do-dham",
  },
  {
    icon: Heart,
    title: "Kedarnath Yatra",
    description:
      "Prepare for a visit to the revered Kedarnath temple in the beautiful Himalayas.",
    tag: "Lord Shiva",
    href: "/pilgrimage/kedarnath",
  },
  {
    icon: Compass,
    title: "Badrinath Yatra",
    description:
      "Discover travel options for a pilgrimage to the sacred Badrinath temple.",
    tag: "Lord Vishnu",
    href: "/pilgrimage/badrinath",
  },
];

const benefits = [
  "Pilgrimage travel planning assistance",
  "Support with suitable accommodation enquiries",
  "Transport and route planning guidance",
  "Options for individuals, families and groups",
  "Help understanding travel schedules",
  "Assistance with booking-related enquiries",
];

const steps = [
  {
    number: "01",
    title: "Choose Your Yatra",
    description:
      "Select your pilgrimage destination and share your preferred travel dates.",
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description:
      "Tell us about your group size, accommodation preferences and transport needs.",
  },
  {
    number: "03",
    title: "Review Your Travel Plan",
    description:
      "Review the proposed itinerary, inclusions, costs and applicable conditions.",
  },
  {
    number: "04",
    title: "Prepare for Your Journey",
    description:
      "Confirm your arrangements and check the latest travel and pilgrimage advisories.",
  },
];

export default function PilgrimToursPage() {
  return (
    <main className="pilgrim-page">
      <PageHero
        eyebrow="OUR SERVICES"
        title="A spiritual journey worth remembering."
        description="Discover pilgrimage travel options and plan your sacred journey with thoughtful travel assistance, comfortable arrangements and clear guidance."
      />

      {/* INTRO */}
      <section className="pilgrim-intro section">
        <div className="container pilgrim-intro-grid">
          <motion.div
            className="pilgrim-intro-content"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="pilgrim-label">
              <Sparkles size={15} />
              JOURNEYS WITH MEANING
            </span>

            <h2>
              Travel with faith.
              <span> Return with memories.</span>
            </h2>

            <p>
              A pilgrimage is more than a journey. It is an opportunity to
              connect with faith, explore sacred destinations and create
              meaningful memories with loved ones.
            </p>

            <p>
              Travel Paradise helps you explore pilgrimage tour options,
              including transport, accommodation enquiries and itinerary
              planning for your spiritual journey.
            </p>

            <Link href="/booking" className="pilgrim-primary-btn">
              Plan Your Yatra
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="pilgrim-hero-visual"
            initial={{ opacity: 0, scale: 0.92, rotateY: 7 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="pilgrim-hero-image">
              <div className="pilgrim-hero-image-overlay" />

              <div className="pilgrim-hero-image-content">
                <span>THE DIVINE HIMALAYAS</span>
                <h3>Where faith meets the mountains.</h3>
              </div>
            </div>

            <div className="pilgrim-floating-card">
              <div className="pilgrim-floating-icon">
                <Mountain size={22} />
              </div>
              <div>
                <strong>Sacred destinations</strong>
                <span>Meaningful travel experiences</span>
              </div>
            </div>

            <div className="pilgrim-decoration pilgrim-decoration-one" />
            <div className="pilgrim-decoration pilgrim-decoration-two" />
          </motion.div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="pilgrim-destinations section">
        <div className="container">
          <motion.div
            className="pilgrim-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="pilgrim-label">EXPLORE PILGRIMAGE TOURS</span>

            <h2>
              Discover sacred <span>destinations.</span>
            </h2>

            <p>
              Explore some of the most revered pilgrimage destinations in
              Uttarakhand and plan a journey that suits your requirements.
            </p>
          </motion.div>

          <div className="pilgrim-destination-grid">
            {pilgrimageTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="pilgrim-destination-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="pilgrim-card-top">
                    <div className="pilgrim-card-icon">
                      <Icon size={25} />
                    </div>
                    <span>{item.tag}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <Link
                    href={item.href}
                    className="pilgrim-card-link"
                  >
                    Explore Journey
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="pilgrim-experience section">
        <div className="container pilgrim-experience-grid">
          <motion.div
            className="pilgrim-experience-visual"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="pilgrim-experience-image">
              <div className="pilgrim-experience-image-content">
                <MapPin size={23} />
                <span>EXPLORE THE HIMALAYAS</span>
                <h3>A journey beyond the ordinary.</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="pilgrim-experience-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="pilgrim-label">TRAVEL WITH CONFIDENCE</span>

            <h2>
              Thoughtful planning.
              <span> A smoother pilgrimage.</span>
            </h2>

            <p>
              Pilgrimage travel, especially in mountainous regions, requires
              preparation. Route conditions, weather, transport availability
              and individual travel requirements should all be considered.
            </p>

            <div className="pilgrim-benefit-list">
              {benefits.map((benefit) => (
                <div className="pilgrim-benefit-item" key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <Link href="/booking" className="pilgrim-text-link">
              Discuss Your Travel Plan
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="pilgrim-process section">
        <div className="container">
          <div className="pilgrim-section-heading">
            <span className="pilgrim-label">HOW IT WORKS</span>

            <h2>
              Four steps to your <span>spiritual journey.</span>
            </h2>

            <p>
              Start planning your pilgrimage with a clear and straightforward
              enquiry process.
            </p>
          </div>

          <div className="pilgrim-process-grid">
            {steps.map((step, index) => (
              <motion.div
                className="pilgrim-process-card"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="pilgrim-step-number">
                  {step.number}
                </span>

                <div className="pilgrim-step-line" />

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL PREPARATION */}
      <section className="pilgrim-preparation section">
        <div className="container">
          <div className="pilgrim-section-heading">
            <span className="pilgrim-label">BEFORE YOU TRAVEL</span>
            <h2>
              Prepare well for your <span>pilgrimage.</span>
            </h2>
            <p>
              A little preparation can help make your journey more comfortable
              and organised.
            </p>
          </div>

          <div className="pilgrim-preparation-grid">
            <div className="pilgrim-preparation-card">
              <CalendarDays size={25} />
              <h3>Check Travel Dates</h3>
              <p>
                Confirm temple opening dates, registration requirements and
                applicable travel schedules.
              </p>
            </div>

            <div className="pilgrim-preparation-card">
              <Mountain size={25} />
              <h3>Understand Route Conditions</h3>
              <p>
                Check weather updates, road conditions and local travel
                advisories before departure.
              </p>
            </div>

            <div className="pilgrim-preparation-card">
              <Users size={25} />
              <h3>Plan for Your Group</h3>
              <p>
                Consider the needs of children, senior citizens and anyone
                requiring additional assistance.
              </p>
            </div>

            <div className="pilgrim-preparation-card">
              <ShieldCheck size={25} />
              <h3>Follow Official Guidance</h3>
              <p>
                Follow current government, local administration and temple
                authority instructions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="pilgrim-information">
        <div className="container">
          <div className="pilgrim-info-panel">
            <div className="pilgrim-info-icon">
              <ShieldCheck size={28} />
            </div>

            <div>
              <h3>Important pilgrimage travel information</h3>
              <p>
                Pilgrimage routes and facilities may be affected by weather,
                road conditions, government instructions and seasonal
                restrictions. Temple access, registrations, helicopter
                services, accommodation and transport are subject to
                availability and the relevant authorities or service
                providers. Please verify the latest official information
                before travelling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="pilgrim-support">
        <div className="container pilgrim-support-grid">
          <div className="pilgrim-support-item">
            <Route size={23} />
            <div>
              <strong>Travel planning</strong>
              <span>Discuss your preferred route</span>
            </div>
          </div>

          <div className="pilgrim-support-item">
            <Headset size={23} />
            <div>
              <strong>Enquiry assistance</strong>
              <span>Get help with your requirements</span>
            </div>
          </div>

          <div className="pilgrim-support-item">
            <Clock size={23} />
            <div>
              <strong>Seasonal planning</strong>
              <span>Consider dates and conditions</span>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}