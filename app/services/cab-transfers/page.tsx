
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  CarFront,
  Plane,
  MapPin,
  Clock3,
  ShieldCheck,
  Headset,
  Route,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Luggage,
  Navigation,
  CalendarDays,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./cab-transfers.css";

const cabServices = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description:
      "Plan convenient pickup and drop-off transfers between airports, hotels and your preferred destinations.",
  },
  {
    icon: CarFront,
    title: "Local City Transfers",
    description:
      "Explore local transportation options for sightseeing, shopping, business visits and city travel.",
  },
  {
    icon: Route,
    title: "Outstation Transfers",
    description:
      "Plan road journeys between cities and destinations with suitable cab travel arrangements.",
  },
  {
    icon: CalendarDays,
    title: "Full-Day Cab Hire",
    description:
      "Enquire about cab arrangements for full-day travel, personal trips and planned itineraries.",
  },
];

const benefits = [
  {
    icon: MapPin,
    title: "Convenient Pickup",
    description:
      "Share your pickup and drop-off locations to plan your transfer.",
  },
  {
    icon: Clock3,
    title: "Flexible Scheduling",
    description:
      "Discuss your preferred travel date, pickup time and journey schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Booking Details",
    description:
      "Review vehicle information, applicable fares and travel conditions before confirmation.",
  },
  {
    icon: Headset,
    title: "Travel Assistance",
    description:
      "Get assistance with your cab transfer enquiry and travel arrangements.",
  },
];

const bookingSteps = [
  {
    number: "01",
    title: "Share Your Locations",
    description:
      "Tell us your pickup point, destination and preferred travel date.",
  },
  {
    number: "02",
    title: "Choose Your Requirement",
    description:
      "Discuss your transfer type, passenger count and vehicle preferences.",
  },
  {
    number: "03",
    title: "Review Your Quote",
    description:
      "Check the proposed fare, vehicle details and applicable conditions.",
  },
  {
    number: "04",
    title: "Confirm Your Journey",
    description:
      "Proceed with the booking after reviewing and accepting the details.",
  },
];

export default function CabTransfersPage() {
  return (
    <main className="cab-page">
      <PageHero
        eyebrow="OUR TRAVEL SERVICES"
        title="Cab Transfers"
        description="Make your road journeys easier to plan with cab transfer assistance for airport pickups, local travel and outstation journeys."
      />

      {/* INTRODUCTION */}

      <section className="cab-intro cab-section">
        <div className="container cab-intro-grid">
          <motion.div
            className="cab-intro-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="cab-eyebrow">
              <Navigation size={16} />
              YOUR ROAD JOURNEY STARTS HERE
            </span>

            <h2>
              Get there with
              <span> convenient cab travel.</span>
            </h2>

            <p>
              Whether you need an airport transfer, a local city cab or
              transportation for an outstation trip, planning your road
              journey in advance can make travelling more convenient.
            </p>

            <p>
              Travel Paradise Online Pvt. Ltd. helps you explore cab
              transfer arrangements based on your route, schedule,
              passenger requirements and travel preferences.
            </p>

            <div className="cab-check-list">
              <div>
                <CheckCircle2 size={19} />
                Airport pickup and drop
              </div>
              <div>
                <CheckCircle2 size={19} />
                Local city transportation
              </div>
              <div>
                <CheckCircle2 size={19} />
                Outstation cab enquiries
              </div>
              <div>
                <CheckCircle2 size={19} />
                Full-day cab arrangements
              </div>
            </div>

            <Link href="/booking" className="cab-primary-btn">
              Enquire for a Cab
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          {/* VISUAL */}

          <motion.div
            className="cab-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="cab-visual-circle cab-circle-one" />
            <div className="cab-visual-circle cab-circle-two" />

            <div className="cab-visual-content">
              <div className="cab-car-icon">
                <CarFront size={75} strokeWidth={1.4} />
              </div>

              <span>TRAVEL YOUR WAY</span>

              <h3>Every Journey, Connected.</h3>

              <p>
                Plan comfortable road transfers around your travel needs.
              </p>

              <div className="cab-route-decoration">
                <span />
                <MapPin size={23} />
                <span />
              </div>
            </div>

            <div className="cab-floating-card">
              <div className="cab-floating-icon">
                <Navigation size={21} />
              </div>

              <div>
                <strong>Cab Transfers</strong>
                <span>Plan your next road journey</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CAB SERVICES */}

      <section className="cab-services cab-section">
        <div className="container">
          <div className="cab-section-heading">
            <span className="cab-eyebrow">OUR CAB SERVICES</span>

            <h2>
              Find the Right <span>Transfer Option</span>
            </h2>

            <p>
              Explore cab transfer assistance for different travel
              requirements and journey types.
            </p>
          </div>

          <div className="cab-services-grid">
            {cabServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="cab-service-card"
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
                  <span className="cab-service-number">
                    0{index + 1}
                  </span>

                  <div className="cab-service-icon">
                    <Icon size={31} />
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

      <section className="cab-benefits cab-section">
        <div className="container">
          <div className="cab-section-heading">
            <span className="cab-eyebrow">
              A CONVENIENT TRAVEL EXPERIENCE
            </span>

            <h2>
              Road Travel <span>Made Simpler</span>
            </h2>

            <p>
              Helpful booking assistance to organise your cab journey
              with greater clarity and convenience.
            </p>
          </div>

          <div className="cab-benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  className="cab-benefit-card"
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                >
                  <div className="cab-benefit-icon">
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

      <section className="cab-process cab-section">
        <div className="container">
          <div className="cab-section-heading">
            <span className="cab-eyebrow">HOW IT WORKS</span>

            <h2>
              Book Your Cab in <span>Four Steps</span>
            </h2>

            <p>
              Start with your travel details and move towards a
              well-planned cab transfer.
            </p>
          </div>

          <div className="cab-steps-grid">
            {bookingSteps.map((step, index) => (
              <motion.article
                className="cab-step"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <span className="cab-step-number">
                  {step.number}
                </span>

                {index !== bookingSteps.length - 1 && (
                  <span className="cab-step-connector" />
                )}

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}

      <section className="cab-information">
        <div className="container cab-info-inner">
          <div className="cab-info-icon">
            <Luggage size={27} />
          </div>

          <div>
            <h3>Important Cab Booking Information</h3>

            <p>
              Cab availability, vehicle categories, fares, toll charges,
              parking fees, driver allowances and cancellation conditions
              may vary depending on the route and service provider.
              Confirm the complete fare and journey details before
              making payment.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <BookingCTA />
    </main>
  );
}
