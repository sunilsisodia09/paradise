
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Compass,
  Target,
  Eye,
  HeartHandshake,
  Plane,
  Hotel,
  MapPin,
  ShieldCheck,
  Users,
  Headset,
  BriefcaseBusiness,
  Building2,
  FileCheck,
  Sparkles,
  Quote,
  CheckCircle2,
  Mail,
  Phone,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";
import PageHero from "@/components/Common/PageHero";

import "./about.css";

const departments = [
  {
    icon: BriefcaseBusiness,
    title: "Management & Leadership",
    description:
      "Strategic planning, company development and overall business management.",
  },
  {
    icon: Plane,
    title: "Travel Operations",
    description:
      "Coordination of travel bookings, itineraries, transportation and tour arrangements.",
  },
  {
    icon: Users,
    title: "Travel Consultants",
    description:
      "Travel guidance, destination information and personalised holiday planning.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Assistance with customer enquiries, booking updates and travel-related support.",
  },
  {
    icon: FileCheck,
    title: "Visa & Documentation",
    description:
      "Guidance with visa applications, travel documentation and related requirements.",
  },
  {
    icon: Building2,
    title: "Business Administration",
    description:
      "Administrative coordination, records, accounts and business support.",
  },
];

const services = [
  {
    icon: Plane,
    title: "Flight Bookings",
    description: "Domestic and international flight booking assistance.",
  },
  {
    icon: Hotel,
    title: "Hotel Reservations",
    description: "Accommodation options for different travel needs.",
  },
  {
    icon: Globe2,
    title: "Holiday Packages",
    description: "Planned holidays, sightseeing and customised tours.",
  },
  {
    icon: MapPin,
    title: "Pilgrimage Tours",
    description: "Travel arrangements for religious and spiritual journeys.",
  },
  {
    icon: FileCheck,
    title: "Visa Assistance",
    description: "Guidance for visa documentation and application processes.",
  },
  {
    icon: ShieldCheck,
    title: "Travel Insurance",
    description: "Travel insurance assistance for added peace of mind.",
  },
];

const highlights = [
  "Personalised travel planning",
  "Multiple travel service options",
  "Domestic and international travel assistance",
  "Holiday and pilgrimage arrangements",
  "Customer-focused support",
  "Travel solutions under one roof",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  const reveal = reduceMotion
    ? { initial: false, whileInView: undefined }
    : {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
      };

  return (
    <main className="about-page">
      <PageHero
        eyebrow="ABOUT TRAVEL PARADISE"
        title="Discover the World With Travel Paradise"
        description="Travel Paradise Online Pvt. Ltd. aims to make every journey more convenient through thoughtful planning, travel assistance and personalised experiences."
      />

      {/* COMPANY INTRODUCTION */}

      <section className="about-intro section-padding">
        <div className="container about-intro-grid">
          <motion.div
            className="about-intro-visual"
            initial={reduceMotion ? false : { opacity: 0, x: -35 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-image-main">
              <Image
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
                alt="Beautiful mountain destination for travellers"
                fill
                priority
                sizes="(max-width: 850px) 100vw, 50vw"
                className="about-intro-image"
              />

              <div className="about-image-overlay" />

              <div className="about-image-content">
                <span>JOURNEYS MADE MEMORABLE</span>
                <h3>Explore More. Experience More.</h3>
                <p>Every journey begins with a destination.</p>
              </div>

              <div className="about-image-icon">
                <Compass size={38} />
              </div>
            </div>

            <div className="about-floating-card">
              <Globe2 size={25} />
              <div>
                <strong>Travel Made Simple</strong>
                <span>Plan. Explore. Experience.</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-intro-content"
            initial={reduceMotion ? false : { opacity: 0, x: 35 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-eyebrow">
              <Sparkles size={15} />
              WHO WE ARE
            </span>

            <h2>
              Your Journey,
              <span> Our Commitment.</span>
            </h2>

            <p>
              Travel Paradise Online Pvt. Ltd. is a travel services company
              focused on helping people plan and organise their journeys with
              convenience and confidence.
            </p>

            <p>
              From flight bookings and hotel reservations to holiday packages,
              pilgrimage tours, visa assistance and transportation, our aim
              is to bring different travel services together in one place.
            </p>

            <p>
              We believe that travelling should be an enjoyable experience.
              Our approach focuses on understanding travel requirements and
              helping customers find suitable travel solutions.
            </p>

            <Link href="/contact" className="about-primary-btn">
              Get in Touch
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* COMPANY PROFILE */}

      <section className="about-profile section-padding">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-eyebrow">COMPANY OVERVIEW</span>
            <h2>
              About <span>Our Company</span>
            </h2>
            <p>
              Learn more about our company, our purpose and the travel
              services we aim to provide.
            </p>
          </div>

          <div className="about-profile-grid">
            <motion.div
              className="about-profile-card"
              {...reveal}
              transition={{ duration: 0.5 }}
            >
              <div className="about-profile-icon">
                <Building2 size={25} />
              </div>
              <span>Registered Company Name</span>
              <h3>Travel Paradise Online Pvt. Ltd.</h3>
            </motion.div>

            <motion.div
              className="about-profile-card"
              {...reveal}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="about-profile-icon">
                <BriefcaseBusiness size={25} />
              </div>
              <span>Industry</span>
              <h3>Travel & Tourism Services</h3>
            </motion.div>

            <motion.div
              className="about-profile-card"
              {...reveal}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <div className="about-profile-icon">
                <Globe2 size={25} />
              </div>
              <span>Business Focus</span>
              <h3>Travel Planning & Assistance</h3>
            </motion.div>

            <motion.div
              className="about-profile-card"
              {...reveal}
              transition={{ duration: 0.5, delay: 0.24 }}
            >
              <div className="about-profile-icon">
                <HeartHandshake size={25} />
              </div>
              <span>Our Approach</span>
              <h3>Customer-Focused Travel Solutions</h3>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VISION MISSION VALUES */}

      <section className="about-purpose section-padding">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-eyebrow">OUR PURPOSE</span>
            <h2>
              What Drives <span>Us Forward</span>
            </h2>
            <p>
              Our values shape the way we approach travel planning and
              customer relationships.
            </p>
          </div>

          <div className="about-purpose-grid">
            <motion.article
              className="about-purpose-card"
              whileHover={reduceMotion ? undefined : { y: -8 }}
            >
              <div className="about-purpose-icon">
                <Eye size={30} />
              </div>
              <span>OUR VISION</span>
              <h3>Making Travel More Accessible</h3>
              <p>
                To become a trusted travel services brand by making travel
                planning convenient, approachable and accessible for
                individuals, families and groups.
              </p>
            </motion.article>

            <motion.article
              className="about-purpose-card"
              whileHover={reduceMotion ? undefined : { y: -8 }}
            >
              <div className="about-purpose-icon">
                <Target size={30} />
              </div>
              <span>OUR MISSION</span>
              <h3>Creating Better Travel Experiences</h3>
              <p>
                To provide helpful travel solutions, understand customer
                requirements and support travellers throughout their planning
                journey.
              </p>
            </motion.article>

            <motion.article
              className="about-purpose-card"
              whileHover={reduceMotion ? undefined : { y: -8 }}
            >
              <div className="about-purpose-icon">
                <HeartHandshake size={30} />
              </div>
              <span>OUR VALUES</span>
              <h3>Trust, Care & Commitment</h3>
              <p>
                To build lasting customer relationships through clear
                communication, responsible service and a customer-first
                approach.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* CHAIRMAN MESSAGE */}

      <section className="about-chairman section-padding">
        <div className="container about-chairman-grid">
          <motion.div
            className="about-chairman-visual"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="chairman-photo-placeholder">
              <Users size={65} />
              <span>Chairman's Photograph</span>
            </div>
            <div className="chairman-design-circle" />
          </motion.div>

          <motion.div
            className="about-chairman-content"
            initial={reduceMotion ? false : { opacity: 0, x: 35 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-eyebrow">
              <Quote size={16} />
              LEADERSHIP MESSAGE
            </span>

            <h2>
              A Message From <span>Our Chairman</span>
            </h2>

            <p className="chairman-quote">
              At Travel Paradise, we believe that every journey has a story
              behind it. Our goal is to make travel planning easier and help
              people discover new places and meaningful experiences.
            </p>

            <p>
              We are committed to building a service-oriented organisation
              where customer requirements, responsible planning and
              professional support remain important parts of our approach.
              We look forward to helping more travellers turn their travel
              plans into memorable journeys.
            </p>

            <div className="chairman-signature">
              <strong>[Chairman's Full Name]</strong>
              <span>Chairman</span>
              <small>Travel Paradise Online Pvt. Ltd.</small>
            </div>
          </motion.div>
        </div>
      </section>

      {/* COMPANY DEPARTMENTS */}

      <section className="about-departments section-padding">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-eyebrow">OUR ORGANISATION</span>
            <h2>
              Our Main <span>Departments</span>
            </h2>
            <p>
              These are suggested functional departments for presenting the
              company's organisational structure. Update them to match the
              company's actual teams.
            </p>
          </div>

          <div className="about-department-grid">
            {departments.map((department, index) => {
              const Icon = department.icon;

              return (
                <motion.article
                  className="about-department-card"
                  key={department.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  whileHover={reduceMotion ? undefined : { y: -7 }}
                >
                  <div className="about-department-icon">
                    <Icon size={25} />
                  </div>

                  <span className="department-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{department.title}</h3>
                  <p>{department.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRAVEL SERVICES */}

      <section className="about-services section-padding">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-eyebrow">WHAT WE OFFER</span>
            <h2>
              Travel Services <span>Under One Roof</span>
            </h2>
            <p>
              Explore a range of travel services designed to help organise
              different types of journeys.
            </p>
          </div>

          <div className="about-services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  className="about-service-card"
                  key={service.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                >
                  <div className="about-service-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="about-services-link">
            <Link href="/services">
              Explore All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TRAVEL PARADISE */}

      <section className="about-why section-padding">
        <div className="container about-why-grid">
          <motion.div
            className="about-why-content"
            initial={reduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="about-eyebrow">WHY TRAVEL PARADISE</span>

            <h2>
              Making Every Step of Your <span>Journey Easier</span>
            </h2>

            <p>
              We aim to make travel planning straightforward by bringing
              essential travel services and helpful assistance together.
            </p>

            <div className="about-highlights">
              {highlights.map((item) => (
                <div className="about-highlight" key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link href="/booking" className="about-primary-btn">
              Plan Your Journey
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="about-why-visual"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful scenic travel destination"
              fill
              sizes="(max-width: 850px) 100vw, 45vw"
              className="about-why-image"
            />

            <div className="about-why-image-overlay" />

            <div className="about-why-card">
              <Compass size={54} />
              <span>YOUR NEXT ADVENTURE</span>
              <h3>Let's Make It Memorable.</h3>
              <p>
                Discover new destinations and create experiences worth
                remembering.
              </p>
              <Link href="/destinations">
                Explore Destinations <ArrowRight size={17} />
              </Link>
            </div>

            <div className="about-why-orbit orbit-one" />
            <div className="about-why-orbit orbit-two" />
          </motion.div>
        </div>
      </section>

      {/* COMPANY LOCATION */}

      <section className="about-location section-padding">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-eyebrow">FIND US</span>
            <h2>
              Our Company <span>Location</span>
            </h2>
            <p>
              Visit our office or get in touch with our team for travel
              enquiries and assistance.
            </p>
          </div>

          <div className="about-location-grid">
            <div className="about-location-info">
              <div className="location-info-icon">
                <MapPin size={28} />
              </div>

              <h3>Travel Paradise Online Pvt. Ltd.</h3>

              <p>
                [Add complete office address, city, state and PIN code here.]
              </p>

              <div className="location-detail">
                <MapPin size={19} />
                <span>[Office Address, City, State, PIN Code]</span>
              </div>

              <div className="location-detail">
                <Phone size={19} />
                <span>[Company Contact Number]</span>
              </div>

              <div className="location-detail">
                <Mail size={19} />
                <span>[Company Email Address]</span>
              </div>

              <p className="location-note">
                Replace the placeholder details with the company's verified
                contact information before publishing.
              </p>

              <Link href="/contact" className="about-primary-btn">
                Contact Our Team
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="about-location-map">
              <div className="map-placeholder">
                <MapPin size={45} />
                <h3>Company Office Location</h3>
                <p>Add the verified Google Maps location to display the map.</p>
                <span>Google Maps location link pending</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="about-final-cta">
        <div className="container about-final-inner">
          <div>
            <span>YOUR NEXT JOURNEY STARTS HERE</span>
            <h2>Let's Work Together.</h2>
            <p>
              Tell us where you want to go. Let's start planning your next
              memorable journey.
            </p>
          </div>

          <Link href="/booking" className="about-final-btn">
            Plan a Trip
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
