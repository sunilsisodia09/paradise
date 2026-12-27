
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  BusFront,
  TrainFront,
  Ticket,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Clock3,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Headset,
  Route,
  Luggage,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./bus-train-bookings.css";

const bookingOptions = [
  {
    icon: BusFront,
    title: "Bus Bookings",
    description:
      "Explore bus travel options for your preferred route, journey date and travel requirements.",
  },
  {
    icon: TrainFront,
    title: "Train Bookings",
    description:
      "Get assistance with train journey planning, route details and ticket booking enquiries.",
  },
];

const benefits = [
  {
    icon: Route,
    title: "Route Planning",
    description:
      "Share your starting point and destination to explore suitable travel routes.",
  },
  {
    icon: CalendarDays,
    title: "Journey Scheduling",
    description:
      "Plan your journey around your preferred departure date and travel schedule.",
  },
  {
    icon: Headset,
    title: "Booking Assistance",
    description:
      "Get guidance with your booking requirements and travel-related enquiries.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Information",
    description:
      "Understand applicable fares, availability and booking conditions before confirmation.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Journey",
    description:
      "Tell us your starting point, destination and preferred travel date.",
  },
  {
    number: "02",
    title: "Explore Options",
    description:
      "Discuss available bus or train options based on your requirements.",
  },
  {
    number: "03",
    title: "Confirm Details",
    description:
      "Review the journey details, applicable fare and booking conditions.",
  },
  {
    number: "04",
    title: "Get Ready to Travel",
    description:
      "Complete the booking process and prepare for your journey.",
  },
];

export default function BusTrainBookingsPage() {
  return (
    <main className="transport-page">
      <PageHero
        eyebrow="OUR TRAVEL SERVICES"
        title="Bus & Train Bookings"
        description="Plan your next journey with convenient bus and train booking assistance. Share your travel requirements and let us help you explore suitable options."
      />

      {/* INTRO SECTION */}

      <section className="transport-intro transport-section">
        <div className="container transport-intro-grid">
          <motion.div
            className="transport-intro-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="transport-eyebrow">
              <Luggage size={16} />
              TRAVEL WITH CONVENIENCE
            </span>

            <h2>
              Your journey begins with
              <span> the right connection.</span>
            </h2>

            <p>
              Whether you are planning a short-distance bus journey or a
              longer train trip, organising your travel details in advance
              makes the experience easier.
            </p>

            <p>
              Travel Paradise Online Pvt. Ltd. helps travellers explore
              suitable bus and train booking options based on their
              destinations, travel dates and preferences.
            </p>

            <div className="transport-check-list">
              <div>
                <CheckCircle2 size={19} />
                Bus travel enquiries
              </div>
              <div>
                <CheckCircle2 size={19} />
                Train travel enquiries
              </div>
              <div>
                <CheckCircle2 size={19} />
                Route and schedule guidance
              </div>
              <div>
                <CheckCircle2 size={19} />
                Booking-related assistance
              </div>
            </div>

            <Link href="/booking" className="transport-primary-btn">
              Plan Your Journey
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="transport-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="transport-visual-circle circle-one" />
            <div className="transport-visual-circle circle-two" />

            <div className="transport-visual-content">
              <div className="transport-main-icon">
                <TrainFront size={66} strokeWidth={1.4} />
              </div>

              <span>YOUR JOURNEY, YOUR WAY</span>
              <h3>Connect. Explore. Travel.</h3>
              <p>Find a convenient way to reach your destination.</p>

              <div className="transport-route-line">
                <span />
                <div>
                  <MapPin size={18} />
                </div>
                <span />
              </div>
            </div>

            <div className="transport-floating-card">
              <BusFront size={23} />
              <div>
                <strong>Bus & Train</strong>
                <span>Travel booking assistance</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BOOKING OPTIONS */}

      <section className="transport-options transport-section">
        <div className="container">
          <div className="transport-section-heading">
            <span className="transport-eyebrow">OUR BOOKING SERVICES</span>
            <h2>
              Choose Your <span>Travel Option</span>
            </h2>
            <p>
              Explore bus and train travel assistance for your upcoming
              journey.
            </p>
          </div>

          <div className="transport-options-grid">
            {bookingOptions.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="transport-option-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  whileHover={{ y: -7 }}
                >
                  <div className="transport-option-icon">
                    <Icon size={34} />
                  </div>

                  <span className="transport-card-number">
                    0{index + 1}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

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

      <section className="transport-benefits transport-section">
        <div className="container">
          <div className="transport-section-heading">
            <span className="transport-eyebrow">A BETTER TRAVEL EXPERIENCE</span>
            <h2>
              Travel Planning <span>Made Easier</span>
            </h2>
            <p>
              We aim to simplify your travel planning with helpful booking
              information and personalised assistance.
            </p>
          </div>

          <div className="transport-benefits-grid">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="transport-benefit-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div className="transport-benefit-icon">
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

      {/* HOW IT WORKS */}

      <section className="transport-process transport-section">
        <div className="container">
          <div className="transport-section-heading">
            <span className="transport-eyebrow">SIMPLE BOOKING PROCESS</span>
            <h2>
              How It <span>Works</span>
            </h2>
            <p>
              Four simple steps to help you get started with your travel
              enquiry.
            </p>
          </div>

          <div className="transport-steps-grid">
            {steps.map((step, index) => (
              <motion.article
                className="transport-step"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className="transport-step-number">
                  {step.number}
                </span>

                {index !== steps.length - 1 && (
                  <span className="transport-step-connector" />
                )}

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}

      <section className="transport-information">
        <div className="container transport-info-inner">
          <div className="transport-info-icon">
            <Clock3 size={28} />
          </div>

          <div>
            <h3>Important Booking Information</h3>
            <p>
              Bus and train availability, ticket prices, departure schedules,
              seat availability and booking conditions are subject to the
              respective transport operator and booking platform. Please
              verify all journey details before completing payment.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}

      <BookingCTA />
    </main>
  );
}
