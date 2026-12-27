
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  Plane,
  Globe2,
  BriefcaseBusiness,
  Users,
  CalendarDays,
  Clock3,
  ShieldCheck,
  Headset,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Luggage,
  PlaneTakeoff,
  Ticket,
  Search,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./flights.css";

const flightServices = [
  {
    icon: Plane,
    title: "Domestic Flight Bookings",
    description:
      "Explore flight options for travel between cities and destinations across India.",
  },
  {
    icon: Globe2,
    title: "International Flights",
    description:
      "Plan international journeys with assistance exploring suitable routes and flight options.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Flight Bookings",
    description:
      "Enquire about flight arrangements for business travel, meetings and corporate trips.",
  },
  {
    icon: Users,
    title: "Group Flight Bookings",
    description:
      "Discuss flight booking requirements for families, groups, events and organised tours.",
  },
];

const benefits = [
  {
    icon: Search,
    title: "Flight Options",
    description:
      "Explore available routes and flight options based on your travel requirements.",
  },
  {
    icon: CalendarDays,
    title: "Flexible Travel Planning",
    description:
      "Share your preferred dates and discuss suitable travel schedules.",
  },
  {
    icon: ShieldCheck,
    title: "Booking Information",
    description:
      "Review fare rules, baggage allowances and ticket conditions before booking.",
  },
  {
    icon: Headset,
    title: "Travel Assistance",
    description:
      "Get assistance with flight enquiries and booking-related questions.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Journey",
    description:
      "Tell us your departure city, destination and preferred travel dates.",
  },
  {
    number: "02",
    title: "Explore Flight Options",
    description:
      "Discuss available flight options, schedules and applicable fares.",
  },
  {
    number: "03",
    title: "Review Flight Details",
    description:
      "Check passenger details, baggage allowances, fare rules and conditions.",
  },
  {
    number: "04",
    title: "Confirm Your Booking",
    description:
      "Proceed with ticket booking after reviewing and accepting the details.",
  },
];

export default function FlightsPage() {
  return (
    <main className="flights-page">
      <PageHero
        eyebrow="OUR TRAVEL SERVICES"
        title="Flight Bookings"
        description="Explore domestic and international flight booking assistance with travel options shaped around your destination, schedule and preferences."
      />

      {/* INTRODUCTION */}

      <section className="flight-intro flight-section">
        <div className="container flight-intro-grid">
          <motion.div
            className="flight-intro-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="flight-eyebrow">
              <PlaneTakeoff size={17} />
              YOUR JOURNEY STARTS IN THE SKY
            </span>

            <h2>
              Find your next flight.
              <span> Travel with confidence.</span>
            </h2>

            <p>
              Whether you are planning a domestic holiday, an
              international vacation or a business trip, choosing the
              right flight is an important part of your travel plans.
            </p>

            <p>
              Travel Paradise Online Pvt. Ltd. assists travellers with
              flight booking enquiries, helping them explore flight
              options based on their destination, travel dates,
              passenger requirements and budget.
            </p>

            <div className="flight-check-list">
              <div>
                <CheckCircle2 size={19} />
                Domestic flight enquiries
              </div>

              <div>
                <CheckCircle2 size={19} />
                International flight enquiries
              </div>

              <div>
                <CheckCircle2 size={19} />
                Corporate travel bookings
              </div>

              <div>
                <CheckCircle2 size={19} />
                Family and group bookings
              </div>
            </div>

            <Link href="/booking" className="flight-primary-btn">
              Enquire About Flights
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          {/* FLIGHT VISUAL */}

          <motion.div
            className="flight-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flight-visual-circle flight-circle-one" />
            <div className="flight-visual-circle flight-circle-two" />

            <div className="flight-visual-content">
              <div className="flight-plane-icon">
                <Plane size={76} strokeWidth={1.3} />
              </div>

              <span>DISCOVER THE WORLD</span>

              <h3>Where Would You Like to Fly?</h3>

              <p>
                Explore new destinations and plan your next journey
                with the right flight arrangements.
              </p>

              <div className="flight-route-decoration">
                <div>
                  <MapPin size={19} />
                </div>

                <span />

                <div>
                  <PlaneTakeoff size={21} />
                </div>
              </div>
            </div>

            <div className="flight-floating-card">
              <div className="flight-floating-icon">
                <Ticket size={22} />
              </div>

              <div>
                <strong>Flight Enquiries</strong>
                <span>Domestic & International</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FLIGHT SERVICES */}

      <section className="flight-services flight-section">
        <div className="container">
          <div className="flight-section-heading">
            <span className="flight-eyebrow">
              EXPLORE OUR FLIGHT SERVICES
            </span>

            <h2>
              Flights for Every <span>Travel Purpose</span>
            </h2>

            <p>
              From personal holidays to business journeys, explore
              flight booking assistance for different travel needs.
            </p>
          </div>

          <div className="flight-services-grid">
            {flightServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="flight-service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -7 }}
                >
                  <span className="flight-card-number">
                    0{index + 1}
                  </span>

                  <div className="flight-service-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link href="/booking">
                    Enquire Now
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}

      <section className="flight-benefits flight-section">
        <div className="container">
          <div className="flight-section-heading">
            <span className="flight-eyebrow">
              WHY PLAN WITH US
            </span>

            <h2>
              A Simpler Way to <span>Plan Your Flights</span>
            </h2>

            <p>
              Get assistance understanding flight options and
              organising your travel details.
            </p>
          </div>

          <div className="flight-benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  className="flight-benefit-card"
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                >
                  <div className="flight-benefit-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOOKING PROCESS */}

      <section className="flight-process flight-section">
        <div className="container">
          <div className="flight-section-heading">
            <span className="flight-eyebrow">
              HOW IT WORKS
            </span>

            <h2>
              Four Steps to <span>Book Your Flight</span>
            </h2>

            <p>
              From your initial enquiry to ticket confirmation,
              understand the flight booking process.
            </p>
          </div>

          <div className="flight-steps-grid">
            {steps.map((step, index) => (
              <motion.article
                className="flight-step"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <span className="flight-step-number">
                  {step.number}
                </span>

                {index !== steps.length - 1 && (
                  <span className="flight-step-connector" />
                )}

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL INFORMATION */}

      <section className="flight-information">
        <div className="container flight-info-inner">
          <div className="flight-info-icon">
            <Luggage size={27} />
          </div>

          <div>
            <h3>Important Flight Booking Information</h3>

            <p>
              Flight schedules, seat availability, ticket prices,
              baggage allowances, cancellation policies and other
              conditions are determined by the respective airline.
              Fares may change until ticket issuance. Always verify
              passenger names, travel dates, baggage details and fare
              conditions before confirming payment.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <BookingCTA />
    </main>
  );
}
