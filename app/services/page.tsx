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
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";
import "./services.css";

const services = [
  {
    number: "01",
    title: "Flight Bookings",
    description:
      "Explore domestic and international flight options for holidays, business trips and group travel.",
    icon: Plane,
    href: "/services/flights",
    tag: "AIR TRAVEL",
  },
  {
    number: "02",
    title: "Hotel Reservations",
    description:
      "Find accommodation options that suit your destination, comfort preferences and travel budget.",
    icon: Hotel,
    href: "/services/hotels",
    tag: "STAY COMFORTABLY",
  },
  {
    number: "03",
    title: "Visa Assistance",
    description:
      "Get guidance on visa documentation, application preparation and destination-specific requirements.",
    icon: FileCheck,
    href: "/services/visa-assistance",
    tag: "TRAVEL DOCUMENTS",
  },
  {
    number: "04",
    title: "Tour Packages",
    description:
      "Discover holiday ideas, customised itineraries, sightseeing experiences and group journeys.",
    icon: MapPinned,
    href: "/services/tour-packages",
    tag: "HOLIDAY PLANNING",
  },
  {
    number: "05",
    title: "Pilgrimage Tours",
    description:
      "Plan spiritual journeys with itinerary guidance and travel arrangements for pilgrimage destinations.",
    icon: Mountain,
    href: "/pilgrimage",
    tag: "SPIRITUAL JOURNEYS",
  },
  {
    number: "06",
    title: "Charter Bookings",
    description:
      "Enquire about private and group charter travel options through authorised aviation operators.",
    icon: PlaneTakeoff,
    href: "/services/charter-bookings",
    tag: "SPECIALISED TRAVEL",
  },
  {
    number: "07",
    title: "Cab Transfers",
    description:
      "Arrange point-to-point transfers, airport pickups and local transportation for your journey.",
    icon: Car,
    href: "/services/cab-transfers",
    tag: "GROUND TRANSPORT",
  },
  {
    number: "08",
    title: "Bus & Train Bookings",
    description:
      "Explore bus and railway travel options for convenient journeys between destinations.",
    icon: Train,
    href: "/services/bus-train-bookings",
    tag: "RAIL & ROAD",
  },
  {
    number: "09",
    title: "Travel Insurance",
    description:
      "Understand travel insurance options and policy considerations before your next trip.",
    icon: ShieldCheck,
    href: "/services/travel-insurance",
    tag: "TRAVEL PROTECTION",
  },
];

const benefits = [
  {
    icon: Globe2,
    title: "Multiple travel services",
    description: "Explore different travel arrangements in one place.",
  },
  {
    icon: Headphones,
    title: "Personal assistance",
    description: "Get support while discussing your travel requirements.",
  },
  {
    icon: Clock3,
    title: "Convenient planning",
    description: "Bring important travel details together more easily.",
  },
  {
    icon: CheckCircle2,
    title: "Clear information",
    description: "Understand available options, conditions and next steps.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share your plans",
    description:
      "Tell us your destination, dates, number of travellers and preferences.",
  },
  {
    number: "02",
    title: "Explore options",
    description:
      "Discuss suitable travel services and available arrangements.",
  },
  {
    number: "03",
    title: "Confirm details",
    description:
      "Review pricing, inclusions, availability and applicable conditions.",
  },
  {
    number: "04",
    title: "Get ready to travel",
    description:
      "Complete your arrangements and prepare for your journey.",
  },
];

export default function ServicesPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="services-page">
      <PageHero
        eyebrow="TRAVEL SERVICES"
        title="The details, taken care of."
        description="Explore travel services that help bring your plans together, from bookings to on-ground transfers."
      />

      {/* Introduction */}
      <section className="services-intro section">
        <div className="container services-intro-grid">
          <motion.div
            className="services-intro-content"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="services-label">TRAVEL MADE SIMPLER</span>

            <h2>
              Every journey deserves
              <span> thoughtful planning.</span>
            </h2>

            <p>
              Whether you are planning a family holiday, a business trip or a
              spiritual journey, explore travel services designed to help you
              organise the important details.
            </p>

            <p>
              From flights and accommodation to transfers and travel
              assistance, bring your requirements together with one convenient
              point of contact.
            </p>

            <Link href="/booking" className="services-primary-btn">
              Plan your journey <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="services-visual"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="services-visual-orbit orbit-one" />
            <div className="services-visual-orbit orbit-two" />

            <div className="services-globe">
              <Globe2 size={115} strokeWidth={0.8} />
            </div>

            <div className="services-floating-card floating-card-one">
              <Plane size={19} />
              <span>Flight planning</span>
            </div>

            <div className="services-floating-card floating-card-two">
              <Hotel size={19} />
              <span>Hotel stays</span>
            </div>

            <div className="services-floating-card floating-card-three">
              <MapPinned size={19} />
              <span>New destinations</span>
            </div>

            <div className="services-visual-caption">
              <span>YOUR JOURNEY</span>
              <strong>Starts here.</strong>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="services-listing section">
        <div className="container">
          <div className="services-section-heading">
            <div>
              <span className="services-label">WHAT WE OFFER</span>
              <h2>Explore our travel services</h2>
              <p>
                Find the support you need to plan, organise and prepare for
                your next journey.
              </p>
            </div>

            <span className="services-count">09 SERVICES</span>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  className="service-card"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 35 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : (index % 3) * 0.1,
                  }}
                >
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-tag">{service.tag}</span>
                  </div>

                  <div className="service-icon">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link href={service.href} className="service-card-link">
                    Explore service <ArrowUpRight size={17} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="services-benefits section">
        <div className="container">
          <div className="services-benefits-heading">
            <span className="services-label">WHY PLAN WITH US</span>
            <h2>A more organised way to travel.</h2>
            <p>
              Keep your travel requirements organised with helpful guidance
              throughout the planning process.
            </p>
          </div>

          <div className="services-benefits-grid">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="services-benefit"
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="services-benefit-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="services-process section">
        <div className="container">
          <div className="services-process-heading">
            <span className="services-label">HOW IT WORKS</span>
            <h2>From travel idea to travel plan.</h2>
          </div>

          <div className="services-process-grid">
            {steps.map((step) => (
              <div className="services-process-step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="services-final-note">
        <div className="container">
          <div>
            <span>LET'S PLAN SOMETHING MEMORABLE</span>
            <h2>Your next journey starts with a conversation.</h2>
            <p>
              Share your travel requirements and explore the available
              arrangements for your trip.
            </p>
          </div>

          <Link href="/booking" className="services-final-btn">
            Start planning <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}