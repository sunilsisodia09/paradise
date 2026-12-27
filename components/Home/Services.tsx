
"use client";

import Link from "next/link";
import {
  Plane,
  Hotel,
  FileText,
  Map,
  Mountain,
  Send,
  Car,
  Bus,
  Shield,
  ArrowUpRight,
  Phone,
  CalendarCheck,
} from "lucide-react";

import { motion } from "framer-motion";
import { services } from "@/data/services";
import SectionHeading from "@/components/Common/SectionHeading";

import "./Services.css";

const icons = [
  Plane,
  Hotel,
  FileText,
  Map,
  Mountain,
  Send,
  Car,
  Bus,
  Shield,
];

const images = [
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85",
];

const PHONE_NUMBER = "91XXXXXXXXXX";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 55,
    rotateX: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Services() {
  return (
    <section className="services-section section soft-bg">
      <div className="container">

        <motion.div
          className="services-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Every detail, thoughtfully handled."
            description="From your first booking to your final transfer, discover everything you need for a seamless and memorable journey."
          />
        </motion.div>

        <motion.div
          className="service-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            const image = images[index % images.length];

            return (
              <motion.article
                key={service.slug}
                className="service-card"
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  rotateX: 2,
                  rotateY: -2,
                  transition: { duration: 0.3 },
                }}
                style={{ transformPerspective: 1000 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="service-image-link"
                  aria-label={`Explore ${service.title}`}
                >
                  <div
                    className="service-card-image"
                    style={{
                      backgroundImage: `url("${image}")`,
                    }}
                  />

                  <div className="service-image-overlay" />

                  <span className="service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="service-icon">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>

                  <span className="service-image-arrow">
                    <ArrowUpRight size={21} />
                  </span>
                </Link>

                <div className="service-card-content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="service-card-actions">
                    <Link
                      href={`/services/${service.slug}`}
                      className="service-book-btn"
                    >
                      <CalendarCheck size={16} />
                      Book Now
                    </Link>

                    <a
                      href={`tel:+${PHONE_NUMBER}`}
                      className="service-call-btn"
                      aria-label={`Call about ${service.title}`}
                    >
                      <Phone size={16} />
                      Call Us
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          className="services-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="services-bottom-label">
              READY FOR YOUR NEXT ADVENTURE?
            </span>
            <h3>Let&apos;s plan something unforgettable.</h3>
          </div>

          <Link href="/booking" className="services-main-cta">
            Plan Your Trip
            <ArrowUpRight size={19} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
