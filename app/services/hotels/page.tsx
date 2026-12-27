"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Hotel,
  BedDouble,
  MapPin,
  Users,
  Star,
  ShieldCheck,
  Headset,
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Sparkles,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./hotels.css";

const hotelTypes = [
  {
    icon: Hotel,
    title: "Luxury Hotels",
    description:
      "Explore premium stays with elegant rooms, quality hospitality and thoughtful amenities.",
    tag: "Premium comfort",
  },
  {
    icon: BedDouble,
    title: "Budget Stays",
    description:
      "Find comfortable accommodation options that help you make the most of your travel budget.",
    tag: "Value for money",
  },
  {
    icon: Building2,
    title: "Business Hotels",
    description:
      "Convenient accommodation options for business trips, meetings and corporate travel.",
    tag: "Business travel",
  },
  {
    icon: Users,
    title: "Family & Group Stays",
    description:
      "Discover suitable accommodation for family holidays, group tours and special occasions.",
    tag: "Travel together",
  },
];

const benefits = [
  "Accommodation options for different budgets",
  "Support with hotel selection and enquiries",
  "Assistance with room and guest preferences",
  "Help understanding booking policies",
  "Travel planning support from enquiry to confirmation",
  "Options for individual, family and group stays",
];

const steps = [
  {
    number: "01",
    title: "Share Your Travel Details",
    description:
      "Tell us your destination, check-in and check-out dates, and number of guests.",
  },
  {
    number: "02",
    title: "Explore Hotel Options",
    description:
      "Our team can help you explore suitable accommodation options based on your preferences.",
  },
  {
    number: "03",
    title: "Review Your Selection",
    description:
      "Check room details, amenities, pricing and cancellation conditions before confirming.",
  },
  {
    number: "04",
    title: "Confirm Your Stay",
    description:
      "Proceed with your selected booking after reviewing the final details and payment terms.",
  },
];

export default function HotelsPage() {
  return (
    <main className="hotels-page">
      <PageHero
        eyebrow="OUR SERVICES"
        title="Find your perfect place to stay."
        description="From comfortable budget stays to premium hotels, explore accommodation options that make every journey more relaxing."
      />

      {/* INTRO SECTION */}
      <section className="hotels-intro section">
        <div className="container hotels-intro-grid">
          <motion.div
            className="hotels-intro-content"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="hotels-label">
              <Sparkles size={15} />
              COMFORT STARTS HERE
            </span>

            <h2>
              A better stay makes
              <span> a better journey.</span>
            </h2>

            <p>
              The right accommodation can make your travel experience even
              more memorable. Travel Paradise helps you explore hotel options
              according to your destination, travel dates, budget and
              preferences.
            </p>

            <p>
              Whether you are travelling for leisure, business, a family
              holiday or a group tour, our team can assist you with your
              accommodation enquiry.
            </p>

            <Link href="/booking" className="hotels-primary-btn">
              Enquire About Hotels
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="hotels-visual"
            initial={{ opacity: 0, scale: 0.92, rotateY: 8 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="hotels-image-frame">
              <div className="hotels-image-overlay" />

              <div className="hotels-visual-content">
                <span>YOUR COMFORT, OUR PRIORITY</span>
                <h3>Stay well. Travel better.</h3>
              </div>
            </div>

            <div className="hotels-floating-card">
              <div className="hotels-floating-icon">
                <Star size={20} fill="currentColor" />
              </div>
              <div>
                <strong>Thoughtful stays</strong>
                <span>Options for every journey</span>
              </div>
            </div>

            <div className="hotels-decoration hotels-decoration-one" />
            <div className="hotels-decoration hotels-decoration-two" />
          </motion.div>
        </div>
      </section>

      {/* HOTEL TYPES */}
      <section className="hotels-types section">
        <div className="container">
          <motion.div
            className="hotels-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="hotels-label">ACCOMMODATION OPTIONS</span>
            <h2>
              Stays for every <span>kind of traveller.</span>
            </h2>
            <p>
              Explore different accommodation categories and choose what
              suits your travel style.
            </p>
          </motion.div>

          <div className="hotels-type-grid">
            {hotelTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="hotels-type-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="hotels-card-icon">
                    <Icon size={25} />
                  </div>

                  <span className="hotels-card-tag">{item.tag}</span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <Link href="/booking" className="hotels-card-link">
                    Make an enquiry
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="hotels-benefits section">
        <div className="container hotels-benefits-grid">
          <motion.div
            className="hotels-benefits-visual"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="hotels-benefits-image">
              <div className="hotels-benefits-image-content">
                <MapPin size={22} />
                <span>YOUR NEXT DESTINATION</span>
                <h3>Make every stay count.</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hotels-benefits-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="hotels-label">WHY CHOOSE OUR SUPPORT</span>

            <h2>
              More comfort.
              <span> Less planning stress.</span>
            </h2>

            <p>
              Finding the right hotel involves more than choosing a room.
              Consider the location, amenities, guest requirements and
              booking conditions before making your decision.
            </p>

            <div className="hotels-benefit-list">
              {benefits.map((benefit) => (
                <div className="hotels-benefit-item" key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="hotels-process section">
        <div className="container">
          <div className="hotels-section-heading">
            <span className="hotels-label">SIMPLE BOOKING PROCESS</span>
            <h2>
              Your hotel booking, <span>made simpler.</span>
            </h2>
            <p>
              A straightforward process to help you find accommodation for
              your next trip.
            </p>
          </div>

          <div className="hotels-process-grid">
            {steps.map((step, index) => (
              <motion.div
                className="hotels-process-card"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="hotels-step-number">{step.number}</span>
                <div className="hotels-step-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="hotels-info-section">
        <div className="container">
          <div className="hotels-info-panel">
            <div className="hotels-info-icon">
              <ShieldCheck size={28} />
            </div>

            <div className="hotels-info-content">
              <h3>Before confirming your hotel booking</h3>
              <p>
                Please review the final hotel name, room category, guest
                details, check-in and check-out dates, included amenities,
                taxes, payment terms and cancellation policy. Room availability
                and prices can change until the booking is confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT STRIP */}
      <section className="hotels-support">
        <div className="container hotels-support-inner">
          <div className="hotels-support-item">
            <CalendarDays size={23} />
            <div>
              <strong>Flexible travel planning</strong>
              <span>Share your preferred dates</span>
            </div>
          </div>

          <div className="hotels-support-item">
            <Headset size={23} />
            <div>
              <strong>Enquiry assistance</strong>
              <span>Get help with your requirements</span>
            </div>
          </div>

          <div className="hotels-support-item">
            <ShieldCheck size={23} />
            <div>
              <strong>Review before booking</strong>
              <span>Understand terms and conditions</span>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}