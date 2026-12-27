"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Plane,
  HeartPulse,
  Luggage,
  Clock,
  Headphones,
  FileCheck,
  Globe2,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  BriefcaseBusiness,
  Users,
  Stethoscope,
  Wallet,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./travel-insurance.css";

const insuranceTypes = [
  {
    icon: HeartPulse,
    title: "Medical & Emergency Cover",
    description:
      "Explore policies that may help cover eligible emergency medical expenses and hospitalisation during your trip.",
  },
  {
    icon: Plane,
    title: "Trip Cancellation",
    description:
      "Find policies that may provide protection against eligible non-refundable travel expenses when a covered event disrupts your plans.",
  },
  {
    icon: Luggage,
    title: "Baggage Protection",
    description:
      "Understand available cover for eligible baggage loss, damage or delay during your journey.",
  },
  {
    icon: Clock,
    title: "Travel Delay",
    description:
      "Explore cover for qualifying travel delays and additional expenses, subject to policy conditions.",
  },
  {
    icon: Globe2,
    title: "International Travel",
    description:
      "Consider travel insurance options designed for international trips and destination-specific requirements.",
  },
  {
    icon: Users,
    title: "Family Travel Insurance",
    description:
      "Compare suitable policy options for families travelling together, based on traveller ages and trip details.",
  },
];

const benefits = [
  "Understand available policy options",
  "Compare coverage and exclusions",
  "Get help with insurance enquiries",
  "Review policy details before purchase",
];

const steps = [
  {
    number: "01",
    title: "Share Your Travel Details",
    description:
      "Tell us your destination, travel dates, trip duration and number of travellers.",
  },
  {
    number: "02",
    title: "Explore Policy Options",
    description:
      "Review available insurance options based on your journey and requirements.",
  },
  {
    number: "03",
    title: "Compare Coverage",
    description:
      "Check benefits, exclusions, limits, deductibles and policy conditions carefully.",
  },
  {
    number: "04",
    title: "Confirm Your Policy",
    description:
      "Proceed with the selected insurer after reviewing the complete policy documentation.",
  },
];

export default function TravelInsurancePage() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.65, ease: "easeOut" as const },
  };

  return (
    <main className="travel-insurance-page">
      <PageHero
        eyebrow="OUR SERVICES"
        title="Travel Insurance"
        description="Travel with greater confidence. Explore insurance options designed to help protect your journey against unexpected situations."
      />

      {/* INTRO */}
      <section className="ti-intro section">
        <div className="container ti-intro-grid">
          <motion.div className="ti-intro-content" {...reveal}>
            <span className="ti-label">
              <ShieldCheck size={16} />
              TRAVEL WITH CONFIDENCE
            </span>

            <h2>
              A little preparation can make
              <span> a big difference.</span>
            </h2>

            <p>
              Unexpected situations can affect even the best-planned trips.
              Travel insurance can help protect against certain covered
              expenses and travel disruptions, depending on the policy you
              choose.
            </p>

            <p>
              Travel Paradise helps you explore available insurance options
              based on your destination, travel duration and individual
              requirements.
            </p>

            <div className="ti-intro-points">
              <div>
                <CheckCircle2 />
                Medical cover options
              </div>
              <div>
                <CheckCircle2 />
                Travel disruption protection
              </div>
              <div>
                <CheckCircle2 />
                Baggage protection options
              </div>
            </div>

            <Link href="/booking" className="ti-primary-btn">
              Explore Insurance <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="ti-visual"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="ti-visual-bg" />

            <div className="ti-shield">
              <div className="ti-shield-glow" />
              <ShieldCheck size={100} strokeWidth={1.25} />
            </div>

            <div className="ti-floating-card ti-card-one">
              <span className="ti-small-icon">
                <HeartPulse size={20} />
              </span>
              <div>
                <strong>Medical Cover</strong>
                <small>Explore available options</small>
              </div>
            </div>

            <div className="ti-floating-card ti-card-two">
              <span className="ti-small-icon">
                <Plane size={20} />
              </span>
              <div>
                <strong>Travel Protection</strong>
                <small>Plan with confidence</small>
              </div>
            </div>

            <div className="ti-orbit ti-orbit-one" />
            <div className="ti-orbit ti-orbit-two" />
          </motion.div>
        </div>
      </section>

      {/* INSURANCE TYPES */}
      <section className="ti-types section">
        <div className="container">
          <motion.div className="ti-section-heading" {...reveal}>
            <span className="ti-label">INSURANCE OPTIONS</span>
            <h2>
              Explore protection for
              <span> every journey.</span>
            </h2>
            <p>
              Different trips have different needs. Explore the types of
              travel insurance coverage that may be available.
            </p>
          </motion.div>

          <div className="ti-types-grid">
            {insuranceTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="ti-type-card"
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.55,
                    delay: reduceMotion ? 0 : index * 0.07,
                  }}
                >
                  <div className="ti-type-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <span className="ti-card-arrow">
                    <ArrowRight size={18} />
                  </span>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section className="ti-coverage section">
        <div className="container ti-coverage-grid">
          <motion.div className="ti-coverage-content" {...reveal}>
            <span className="ti-label">WHY CONSIDER TRAVEL INSURANCE?</span>

            <h2>
              Be better prepared
              <span> for the unexpected.</span>
            </h2>

            <p>
              The right policy can provide financial protection against
              specific unexpected events covered under its terms and
              conditions.
            </p>

            <div className="ti-benefit-list">
              {benefits.map((benefit) => (
                <div key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <Link href="/booking" className="ti-primary-btn">
              Request Assistance <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div className="ti-coverage-visual" {...reveal}>
            <div className="ti-coverage-image">
              <div className="ti-image-overlay">
                <span>TRAVEL SMARTER</span>
                <h3>
                  Confidence begins
                  <br />
                  with preparation.
                </h3>
              </div>
            </div>

            <div className="ti-coverage-mini-card">
              <ShieldCheck size={28} />
              <div>
                <strong>Know Your Coverage</strong>
                <span>Read the policy before you travel.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRAVELLER TYPES */}
      <section className="ti-travellers section">
        <div className="container">
          <motion.div className="ti-section-heading" {...reveal}>
            <span className="ti-label">PLANS FOR DIFFERENT TRAVELLERS</span>
            <h2>
              Insurance options for
              <span> your travel needs.</span>
            </h2>
          </motion.div>

          <div className="ti-traveller-grid">
            <div className="ti-traveller-card">
              <Plane />
              <h3>Individual Travellers</h3>
              <p>
                Explore coverage options for solo holidays, business trips
                and personal travel.
              </p>
            </div>

            <div className="ti-traveller-card">
              <Users />
              <h3>Families & Groups</h3>
              <p>
                Find suitable options for families and groups travelling
                together.
              </p>
            </div>

            <div className="ti-traveller-card">
              <BriefcaseBusiness />
              <h3>Business Travellers</h3>
              <p>
                Consider insurance options for domestic and international
                business journeys.
              </p>
            </div>

            <div className="ti-traveller-card">
              <Stethoscope />
              <h3>Senior Travellers</h3>
              <p>
                Review age eligibility, medical conditions and specific
                policy requirements before purchasing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="ti-process section">
        <div className="container">
          <motion.div className="ti-section-heading" {...reveal}>
            <span className="ti-label">SIMPLE PROCESS</span>
            <h2>
              Getting started is
              <span> easy and straightforward.</span>
            </h2>
            <p>
              Our team can help you understand the available options and
              the next steps.
            </p>
          </motion.div>

          <div className="ti-process-grid">
            {steps.map((step, index) => (
              <motion.div
                className="ti-process-card"
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
              >
                <span className="ti-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="ti-information section">
        <div className="container">
          <div className="ti-information-box">
            <div className="ti-information-icon">
              <AlertCircle size={30} />
            </div>

            <div>
              <h2>Important policy information</h2>
              <p>
                Travel insurance coverage, eligibility, exclusions, claim
                limits, deductibles and premiums vary by insurer and policy.
                Pre-existing medical conditions, adventure activities and
                certain travel disruptions may have specific restrictions.
              </p>
              <p>
                Always read the complete policy wording, understand the
                exclusions and confirm that the policy meets your destination's
                requirements before purchasing. Insurance coverage is subject
                to the insurer's terms and approval.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="ti-support">
        <div className="container ti-support-inner">
          <div className="ti-support-icon">
            <Headphones size={34} />
          </div>

          <div className="ti-support-text">
            <span>NEED HELP CHOOSING?</span>
            <h2>Let's find an option for your journey.</h2>
            <p>
              Share your travel details and our team can help you explore
              suitable insurance options.
            </p>
          </div>

          <Link href="/booking" className="ti-support-btn">
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}