"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mountain,
  Palmtree,
  Landmark,
  Compass,
  Camera,
  Users,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Headset,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Globe2,
  Plane,
  Heart,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./tour-packages.css";

const packageTypes = [
  {
    icon: Mountain,
    title: "Adventure Tours",
    description:
      "Explore mountain destinations, scenic routes and outdoor experiences for adventure lovers.",
    tag: "Explore the outdoors",
  },
  {
    icon: Palmtree,
    title: "Holiday Packages",
    description:
      "Plan relaxing holidays with destination options, accommodation enquiries and travel assistance.",
    tag: "Relax and recharge",
  },
  {
    icon: Landmark,
    title: "Pilgrimage Tours",
    description:
      "Discover spiritual journeys to sacred destinations with thoughtful travel planning.",
    tag: "Journeys with faith",
  },
  {
    icon: Globe2,
    title: "International Tours",
    description:
      "Explore overseas holiday possibilities with itinerary and travel arrangement assistance.",
    tag: "Discover the world",
  },
  {
    icon: Users,
    title: "Family & Group Tours",
    description:
      "Plan memorable trips for families, friends, groups and special occasions.",
    tag: "Travel together",
  },
  {
    icon: Camera,
    title: "Sightseeing Tours",
    description:
      "Discover local attractions, cultural highlights and memorable experiences at your destination.",
    tag: "See something new",
  },
];

const benefits = [
  "Tour options for different travel preferences",
  "Assistance with itinerary planning",
  "Accommodation and transport enquiries",
  "Support for individual and group travel",
  "Help understanding package inclusions",
  "Travel planning based on your budget",
];

const steps = [
  {
    number: "01",
    title: "Choose Your Destination",
    description:
      "Tell us where you would like to travel and what kind of holiday you have in mind.",
  },
  {
    number: "02",
    title: "Share Your Requirements",
    description:
      "Share your preferred dates, number of travellers, budget and travel preferences.",
  },
  {
    number: "03",
    title: "Explore Package Options",
    description:
      "Review suitable itinerary options, inclusions, accommodation and estimated costs.",
  },
  {
    number: "04",
    title: "Confirm Your Journey",
    description:
      "Review all booking details and conditions before confirming your travel arrangements.",
  },
];

export default function TourPackagesPage() {
  return (
    <main className="tour-packages-page">
      <PageHero
        eyebrow="OUR SERVICES"
        title="Discover journeys made for you."
        description="From relaxing holidays to exciting adventures, explore tour package options and plan a memorable journey with Travel Paradise."
      />

      {/* INTRO */}
      <section className="tour-intro section">
        <div className="container tour-intro-grid">
          <motion.div
            className="tour-intro-content"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="tour-label">
              <Sparkles size={15} />
              FIND YOUR NEXT EXPERIENCE
            </span>

            <h2>
              More than a holiday.
              <span> A collection of memories.</span>
            </h2>

            <p>
              Every traveller has a different idea of the perfect journey.
              Some look for peaceful escapes, others enjoy adventure, cultural
              discovery or meaningful time with family.
            </p>

            <p>
              Travel Paradise helps you explore tour package options according
              to your destination, travel dates, budget and preferences.
            </p>

            <Link href="/booking" className="tour-primary-btn">
              Plan Your Holiday
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="tour-hero-visual"
            initial={{ opacity: 0, scale: 0.92, rotateY: 7 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="tour-hero-image">
              <div className="tour-hero-overlay" />

              <div className="tour-hero-image-content">
                <span>YOUR JOURNEY BEGINS HERE</span>
                <h3>Go beyond. Feel more.</h3>
              </div>
            </div>

            <div className="tour-floating-card">
              <div className="tour-floating-icon">
                <Compass size={22} />
              </div>
              <div>
                <strong>Explore new places</strong>
                <span>Make every journey memorable</span>
              </div>
            </div>

            <div className="tour-decoration tour-decoration-one" />
            <div className="tour-decoration tour-decoration-two" />
          </motion.div>
        </div>
      </section>

      {/* PACKAGE CATEGORIES */}
      <section className="tour-categories section">
        <div className="container">
          <motion.div
            className="tour-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="tour-label">EXPLORE OUR TOUR OPTIONS</span>

            <h2>
              Find a journey that <span>matches your style.</span>
            </h2>

            <p>
              Explore different travel experiences and choose the type of
              holiday that inspires you.
            </p>
          </motion.div>

          <div className="tour-category-grid">
            {packageTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="tour-category-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="tour-category-top">
                    <div className="tour-category-icon">
                      <Icon size={25} />
                    </div>
                    <span>{item.tag}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <Link href="/booking" className="tour-card-link">
                    Enquire Now
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED EXPERIENCES */}
      <section className="tour-experiences section">
        <div className="container">
          <div className="tour-section-heading">
            <span className="tour-label">TRAVEL INSPIRATION</span>

            <h2>
              Experiences worth <span>looking forward to.</span>
            </h2>

            <p>
              Whatever your travel interests, start with an experience that
              excites you.
            </p>
          </div>

          <div className="tour-experience-grid">
            <motion.article
              className="tour-experience-card tour-experience-large"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="tour-experience-bg tour-bg-mountains" />
              <div className="tour-experience-content">
                <span>
                  <Mountain size={15} /> MOUNTAIN ESCAPES
                </span>
                <h3>Find your peace in the mountains.</h3>
                <Link href="/booking">
                  Explore this experience <ArrowRight size={16} />
                </Link>
              </div>
            </motion.article>

            <motion.article
              className="tour-experience-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="tour-experience-bg tour-bg-beach" />
              <div className="tour-experience-content">
                <span>
                  <Palmtree size={15} /> BEACH HOLIDAYS
                </span>
                <h3>Slow down by the sea.</h3>
                <Link href="/booking">
                  Explore this experience <ArrowRight size={16} />
                </Link>
              </div>
            </motion.article>

            <motion.article
              className="tour-experience-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="tour-experience-bg tour-bg-culture" />
              <div className="tour-experience-content">
                <span>
                  <Landmark size={15} /> CULTURAL JOURNEYS
                </span>
                <h3>Discover stories and traditions.</h3>
                <Link href="/booking">
                  Explore this experience <ArrowRight size={16} />
                </Link>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="tour-benefits section">
        <div className="container tour-benefits-grid">
          <motion.div
            className="tour-benefits-visual"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="tour-benefits-image">
              <div className="tour-benefits-image-content">
                <MapPin size={23} />
                <span>JOURNEYS MADE MEMORABLE</span>
                <h3>Every destination has a story.</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="tour-benefits-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="tour-label">WHY PLAN WITH US</span>

            <h2>
              Your interests.
              <span> Your kind of journey.</span>
            </h2>

            <p>
              Good travel planning starts with understanding what matters to
              you. We help you explore suitable travel arrangements and
              understand the details before you book.
            </p>

            <div className="tour-benefit-list">
              {benefits.map((benefit) => (
                <div className="tour-benefit-item" key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <Link href="/booking" className="tour-text-link">
              Start Planning
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="tour-process section">
        <div className="container">
          <div className="tour-section-heading">
            <span className="tour-label">HOW IT WORKS</span>

            <h2>
              Four steps to your <span>next adventure.</span>
            </h2>

            <p>
              From the first idea to your confirmed arrangements, make your
              travel enquiry with confidence.
            </p>
          </div>

          <div className="tour-process-grid">
            {steps.map((step, index) => (
              <motion.div
                className="tour-process-card"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="tour-step-number">{step.number}</span>
                <div className="tour-step-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL CHECKLIST */}
      <section className="tour-checklist section">
        <div className="container">
          <div className="tour-section-heading">
            <span className="tour-label">PLAN WITH CLARITY</span>

            <h2>
              A few details before <span>you take off.</span>
            </h2>

            <p>
              Keep these important details in mind when reviewing a tour
              package.
            </p>
          </div>

          <div className="tour-checklist-grid">
            <div className="tour-checklist-card">
              <CalendarDays size={25} />
              <h3>Travel Dates</h3>
              <p>
                Confirm departure dates, trip duration and seasonal
                considerations.
              </p>
            </div>

            <div className="tour-checklist-card">
              <Users size={25} />
              <h3>Number of Travellers</h3>
              <p>
                Share the number of adults, children and any special
                requirements.
              </p>
            </div>

            <div className="tour-checklist-card">
              <Heart size={25} />
              <h3>Travel Preferences</h3>
              <p>
                Consider your preferred activities, accommodation and travel
                style.
              </p>
            </div>

            <div className="tour-checklist-card">
              <ShieldCheck size={25} />
              <h3>Package Inclusions</h3>
              <p>
                Review accommodation, transport, meals, exclusions and
                cancellation conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INFORMATION */}
      <section className="tour-information">
        <div className="container">
          <div className="tour-info-panel">
            <div className="tour-info-icon">
              <ShieldCheck size={28} />
            </div>

            <div>
              <h3>Important package information</h3>
              <p>
                Package prices, availability, inclusions and travel conditions
                may change depending on destination, dates, suppliers and
                seasonal demand. Always review the final itinerary, hotel
                details, transport arrangements, payment schedule, exclusions
                and cancellation policy before confirming your booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="tour-support">
        <div className="container tour-support-grid">
          <div className="tour-support-item">
            <Plane size={23} />
            <div>
              <strong>Travel arrangements</strong>
              <span>Explore suitable travel options</span>
            </div>
          </div>

          <div className="tour-support-item">
            <Headset size={23} />
            <div>
              <strong>Enquiry assistance</strong>
              <span>Discuss your holiday requirements</span>
            </div>
          </div>

          <div className="tour-support-item">
            <ShieldCheck size={23} />
            <div>
              <strong>Clear information</strong>
              <span>Review details before booking</span>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}