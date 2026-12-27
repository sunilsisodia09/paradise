
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  Plane,
  BriefcaseBusiness,
  Users,
  Clock3,
  ShieldCheck,
  Headset,
  MapPin,
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Luggage,
  Compass,
  PlaneTakeoff,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./charter-bookings.css";

const charterServices = [
  {
    icon: BriefcaseBusiness,
    title: "Corporate Charter",
    description:
      "Explore private charter arrangements for business travel, executive journeys and corporate requirements.",
  },
  {
    icon: Users,
    title: "Group Charter",
    description:
      "Enquire about charter travel arrangements for groups, events and special travel requirements.",
  },
  {
    icon: PlaneTakeoff,
    title: "Private Aircraft Charter",
    description:
      "Discuss private aircraft options based on your route, passenger count and preferred schedule.",
  },
  {
    icon: CalendarDays,
    title: "Special Occasion Travel",
    description:
      "Explore charter arrangements for weddings, celebrations, personal occasions and other special journeys.",
  },
];

const benefits = [
  {
    icon: Clock3,
    title: "Flexible Scheduling",
    description:
      "Discuss your preferred departure date and travel schedule.",
  },
  {
    icon: MapPin,
    title: "Route-Based Planning",
    description:
      "Share your departure location and destination for suitable charter enquiries.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Information",
    description:
      "Review aircraft details, pricing and applicable travel conditions before confirmation.",
  },
  {
    icon: Headset,
    title: "Personal Assistance",
    description:
      "Get assistance with your charter travel requirements and booking enquiry.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description:
      "Tell us your destination, preferred dates and number of passengers.",
  },
  {
    number: "02",
    title: "Discuss Charter Options",
    description:
      "Explore suitable aircraft and charter possibilities based on your requirements.",
  },
  {
    number: "03",
    title: "Review Your Proposal",
    description:
      "Check the proposed itinerary, aircraft details, pricing and conditions.",
  },
  {
    number: "04",
    title: "Confirm Your Booking",
    description:
      "Proceed after reviewing and accepting the final charter arrangements.",
  },
];

export default function CharterBookingsPage() {
  return (
    <main className="charter-page">
      <PageHero
        eyebrow="OUR PREMIUM TRAVEL SERVICES"
        title="Charter Bookings"
        description="Explore private charter travel arrangements for business journeys, group travel and special occasions. Share your requirements and let our team assist with the next steps."
      />

      {/* INTRO SECTION */}

      <section className="charter-intro charter-section">
        <div className="container charter-intro-grid">
          <motion.div
            className="charter-intro-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="charter-eyebrow">
              <Compass size={16} />
              A MORE PERSONAL WAY TO TRAVEL
            </span>

            <h2>
              Make every journey
              <span> a little more personal.</span>
            </h2>

            <p>
              Some journeys need a different approach to travel planning.
              Private charter services can offer an alternative for
              business trips, group travel and special occasions.
            </p>

            <p>
              Travel Paradise Online Pvt. Ltd. assists with charter
              booking enquiries by understanding your destination,
              passenger requirements, preferred schedule and travel
              expectations.
            </p>

            <div className="charter-check-list">
              <div>
                <CheckCircle2 size={19} />
                Private charter enquiries
              </div>
              <div>
                <CheckCircle2 size={19} />
                Corporate travel requirements
              </div>
              <div>
                <CheckCircle2 size={19} />
                Group charter enquiries
              </div>
              <div>
                <CheckCircle2 size={19} />
                Special occasion travel
              </div>
            </div>

            <Link href="/booking" className="charter-primary-btn">
              Enquire About Charter
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          {/* CHARTER VISUAL */}

          <motion.div
            className="charter-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="charter-orbit charter-orbit-one" />
            <div className="charter-orbit charter-orbit-two" />

            <div className="charter-visual-content">
              <div className="charter-plane-icon">
                <Plane size={78} strokeWidth={1.35} />
              </div>

              <span>TRAVEL BEYOND ORDINARY</span>

              <h3>Your Journey. Your Schedule.</h3>

              <p>
                Explore charter travel arrangements shaped around your
                requirements.
              </p>

              <div className="charter-route">
                <div>
                  <MapPin size={18} />
                </div>
                <span />
                <div>
                  <PlaneTakeoff size={20} />
                </div>
              </div>
            </div>

            <div className="charter-floating-card">
              <div className="charter-floating-icon">
                <PlaneTakeoff size={22} />
              </div>

              <div>
                <strong>Charter Travel</strong>
                <span>Personalised travel enquiry</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHARTER SERVICES */}

      <section className="charter-services charter-section">
        <div className="container">
          <div className="charter-section-heading">
            <span className="charter-eyebrow">
              CHARTER TRAVEL SOLUTIONS
            </span>

            <h2>
              Explore Our <span>Charter Services</span>
            </h2>

            <p>
              Discuss different charter travel requirements with our
              team and explore suitable arrangements.
            </p>
          </div>

          <div className="charter-services-grid">
            {charterServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="charter-service-card"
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
                  <span className="charter-service-number">
                    0{index + 1}
                  </span>

                  <div className="charter-service-icon">
                    <Icon size={31} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link href="/booking">
                    Send Enquiry
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}

      <section className="charter-benefits charter-section">
        <div className="container">
          <div className="charter-section-heading">
            <span className="charter-eyebrow">
              CHARTER BOOKING ASSISTANCE
            </span>

            <h2>
              Planning Made <span>More Convenient</span>
            </h2>

            <p>
              Get clear information and assistance while exploring
              charter travel possibilities.
            </p>
          </div>

          <div className="charter-benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  className="charter-benefit-card"
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                >
                  <div className="charter-benefit-icon">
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

      <section className="charter-process charter-section">
        <div className="container">
          <div className="charter-section-heading">
            <span className="charter-eyebrow">
              HOW CHARTER ENQUIRIES WORK
            </span>

            <h2>
              Four Steps to <span>Get Started</span>
            </h2>

            <p>
              Start with your travel requirements and review the
              proposed arrangements before confirming.
            </p>
          </div>

          <div className="charter-steps-grid">
            {steps.map((step, index) => (
              <motion.article
                className="charter-step"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <span className="charter-step-number">
                  {step.number}
                </span>

                {index !== steps.length - 1 && (
                  <span className="charter-step-connector" />
                )}

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}

      <section className="charter-information">
        <div className="container charter-info-inner">
          <div className="charter-info-icon">
            <Luggage size={27} />
          </div>

          <div>
            <h3>Important Charter Booking Information</h3>

            <p>
              Charter availability, aircraft type, passenger capacity,
              route permissions, airport handling, applicable taxes,
              pricing and operating conditions are subject to the
              respective charter operator and aviation regulations.
              All arrangements must be verified with the authorised
              operator before confirmation and payment.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}

      <BookingCTA />
    </main>
  );
}
