
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Plane,
  Hotel,
  FileCheck,
  MapPinned,
  Mountain,
  PlaneTakeoff,
  Car,
  Train,
  ShieldCheck,
  ArrowUpRight,
  Globe2,
  Headphones,
  Clock3,
  CheckCircle2,
  Compass,
  Map,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./services.css";

const services = [
  {
    number: "01",
    title: "Flight Bookings",
    category: "AIR TRAVEL",
    description:
      "Explore domestic and international flight options with assistance comparing routes, schedules and available fares.",
    icon: Plane,
    href: "/services/flights",
    tag: "Domestic & International",
  },
  {
    number: "02",
    title: "Hotel Reservations",
    category: "ACCOMMODATION",
    description:
      "Find accommodation options for business trips, family holidays and leisure travel, based on your preferences.",
    icon: Hotel,
    href: "/services/hotels",
    tag: "Stay With Comfort",
  },
  {
    number: "03",
    title: "Visa Assistance",
    category: "TRAVEL DOCUMENTS",
    description:
      "Get guidance on visa documentation, application requirements and the process for your intended destination.",
    icon: FileCheck,
    href: "/services/visa-assistance",
    tag: "Documentation Support",
  },
  {
    number: "04",
    title: "Holiday Packages",
    category: "CUSTOM TRAVEL",
    description:
      "Discover thoughtfully planned holiday packages with destination options, accommodation and travel arrangements.",
    icon: MapPinned,
    href: "/services/tour-packages",
    tag: "Personalised Holidays",
  },
  {
    number: "05",
    title: "Pilgrimage Tours",
    category: "SPIRITUAL JOURNEYS",
    description:
      "Plan spiritual journeys and pilgrimage trips with itinerary guidance and travel arrangements for your group.",
    icon: Mountain,
    href: "/pilgrimage",
    tag: "Sacred Destinations",
  },
  {
    number: "06",
    title: "Charter Bookings",
    category: "PRIVATE AIR TRAVEL",
    description:
      "Enquire about charter flight arrangements for eligible private, corporate and group travel requirements.",
    icon: PlaneTakeoff,
    href: "/services/charter-bookings",
    tag: "By Enquiry",
  },
  {
    number: "07",
    title: "Cab & Transfers",
    category: "GROUND TRANSPORT",
    description:
      "Arrange airport transfers, local transportation and outstation cab services according to your travel plans.",
    icon: Car,
    href: "/services/cab-transfers",
    tag: "Comfortable Transfers",
  },
  {
    number: "08",
    title: "Bus & Train Bookings",
    category: "RAIL & ROAD",
    description:
      "Get assistance exploring bus and train travel options for convenient journeys between destinations.",
    icon: Train,
    href: "/services/bus-train-bookings",
    tag: "Connected Journeys",
  },
  {
    number: "09",
    title: "Travel Insurance",
    category: "TRAVEL PROTECTION",
    description:
      "Explore travel insurance options and understand available coverage for your domestic or international trip.",
    icon: ShieldCheck,
    href: "/services/travel-insurance",
    tag: "Travel With Confidence",
  },
];

const benefits = [
  {
    icon: Compass,
    title: "Travel Planning Support",
    description:
      "Get assistance organising your journey, comparing options and understanding travel arrangements.",
  },
  {
    icon: Headphones,
    title: "Personalised Assistance",
    description:
      "Discuss your requirements with our team and get guidance suited to your travel preferences.",
  },
  {
    icon: Clock3,
    title: "Convenient Coordination",
    description:
      "Coordinate different parts of your journey through one travel planning contact.",
  },
  {
    icon: CheckCircle2,
    title: "Clear Information",
    description:
      "Understand available options, booking conditions and important details before confirming.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Plan",
    description:
      "Tell us your destination, travel dates, number of travellers and requirements.",
  },
  {
    number: "02",
    title: "Explore Options",
    description:
      "Review suitable travel options and arrangements based on your preferences.",
  },
  {
    number: "03",
    title: "Confirm Details",
    description:
      "Check the itinerary, availability, pricing and applicable booking conditions.",
  },
  {
    number: "04",
    title: "Get Ready to Go",
    description:
      "Complete your booking and prepare for your upcoming journey.",
  },
];

const reveal = (
  delay = 0,
  shouldReduceMotion: boolean | null = false
) => {
  const reduceMotion = shouldReduceMotion ?? false;

  return {
    initial: reduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: {
      once: true,
      amount: 0.12,
    },
    transition: {
      duration: reduceMotion ? 0 : 0.55,
      delay: reduceMotion ? 0 : delay,
    },
  };
};

export default function ServicesPage() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion ?? false;

  return (
    <main className="services-page">
      <PageHero
        eyebrow="WHAT WE OFFER"
        title="Travel services designed around your journey."
        description="From flights and hotels to holiday packages and pilgrimage tours, explore travel assistance for every step of your journey."
      />

      {/* INTRODUCTION */}
      <section className="services-intro section">
        <div className="container services-intro-grid">
          <motion.div
            className="services-intro-content"
            {...reveal(0, reduceMotion)}
          >
            <span className="services-label">
              YOUR JOURNEY, OUR PRIORITY
            </span>

            <h2>
              Everything you need for a <span>better journey.</span>
            </h2>

            <p>
              Every journey begins with a plan. Whether you are travelling
              for business, a family holiday, a spiritual experience or a
              quick getaway, Travel Paradise helps you explore suitable
              travel arrangements.
            </p>

            <p>
              Discover our range of services and get assistance with
              flights, accommodation, transportation, documentation and
              customised travel planning.
            </p>

            <Link href="/booking" className="services-primary-btn">
              Plan Your Journey
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="services-visual"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.94 }
            }
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
          >
            <div className="services-visual-orbit orbit-one" />
            <div className="services-visual-orbit orbit-two" />

            <div className="services-globe">
              <Globe2 size={112} strokeWidth={1.1} />
            </div>

            <div className="services-floating-card floating-card-one">
              <Plane size={19} />
              <span>Flight Bookings</span>
            </div>

            <div className="services-floating-card floating-card-two">
              <Hotel size={19} />
              <span>Hotel Reservations</span>
            </div>

            <div className="services-floating-card floating-card-three">
              <Map size={19} />
              <span>Holiday Planning</span>
            </div>

            <div className="services-visual-caption">
              <span>EXPLORE MORE</span>
              <strong>Travel Beyond</strong>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ALL SERVICES */}
      <section className="services-listing section">
        <div className="container">
          <motion.div
            className="services-section-heading"
            {...reveal(0, reduceMotion)}
          >
            <div>
              <span className="services-label">OUR SERVICES</span>

              <h2>
                Explore what we <span>offer.</span>
              </h2>

              <p>
                Travel solutions and assistance to help you organise
                your next journey with greater convenience.
              </p>
            </div>

            <div className="services-count">09 SERVICES</div>
          </motion.div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="service-card"
                  key={service.number}
                  {...reveal(
                    (index % 3) * 0.08,
                    reduceMotion
                  )}
                >
                  <div className="service-card-top">
                    <span className="service-number">
                      {service.number}
                    </span>

                    <span className="service-tag">
                      {service.category}
                    </span>
                  </div>

                  <div className="service-icon">
                    <Icon size={29} strokeWidth={1.7} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="service-card-bottom">
                    <span className="service-card-label">
                      {service.tag}
                    </span>

                    <Link
                      href={service.href}
                      className="service-card-link"
                      aria-label={`Explore ${service.title}`}
                    >
                      Explore Service
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="services-benefits section">
        <div className="container">
          <motion.div
            className="services-benefits-heading"
            {...reveal(0, reduceMotion)}
          >
            <span className="services-label">
              THE TRAVEL PARADISE EXPERIENCE
            </span>

            <h2>
              A smoother way to <span>plan your travel.</span>
            </h2>

            <p>
              We focus on making travel planning clear, convenient and
              organised, from your first enquiry to booking confirmation.
            </p>
          </motion.div>

          <div className="services-benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  className="services-benefit"
                  key={benefit.title}
                  {...reveal(
                    index * 0.08,
                    reduceMotion
                  )}
                >
                  <div className="services-benefit-icon">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="services-process section">
        <div className="container">
          <motion.div
            className="services-process-heading"
            {...reveal(0, reduceMotion)}
          >
            <span className="services-label">
              SIMPLE BOOKING PROCESS
            </span>

            <h2>Four steps to your next journey.</h2>
          </motion.div>

          <div className="services-process-grid">
            {steps.map((step, index) => (
              <motion.article
                className="services-process-step"
                key={step.number}
                {...reveal(
                  index * 0.1,
                  reduceMotion
                )}
              >
                <span>{step.number}</span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="services-final-note">
        <div className="container">
          <div>
            <span>LET'S PLAN SOMETHING MEMORABLE</span>

            <h2>
              Your next adventure starts with a conversation.
            </h2>

            <p>
              Share your travel requirements with us and explore
              arrangements that match your journey.
            </p>
          </div>

          <Link href="/booking" className="services-final-btn">
            Start Planning
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* BOOKING CTA */}
      <BookingCTA />
    </main>
  );
}
