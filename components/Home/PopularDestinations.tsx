
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Compass,
  Sparkles,
} from "lucide-react";

import { destinations } from "@/data/destinations";
import SectionHeading from "@/components/Common/SectionHeading";

import "./PopularDestinations.css";

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 55,
    rotateX: 8,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function PopularDestinations() {
  return (
    <section className="popular-destinations section">
      <div className="container">

        <motion.div
          className="destination-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            eyebrow="GO SOMEWHERE NEW"
            title="Places that stay with you."
            description="Discover extraordinary destinations, breathtaking landscapes and experiences worth remembering."
          />
        </motion.div>

        <motion.div
          className="destination-grid"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.13,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {destinations.map((destination, index) => (
            <motion.article
              key={destination.slug}
              className={`destination-card destination-card-${index % 4}`}
              variants={cardVariants}
              style={{ transformPerspective: 1100 }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
            >
              <Link
                href={`/destinations/${destination.slug}`}
                className="destination-card-link"
              >
                <div className="destination-image-wrap">
                  <Image
                    src={destination.image}
                    alt={destination.title}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
                    className="destination-image"
                    priority={index < 2}
                  />
                </div>

                <div className="destination-overlay" />

                <span className="destination-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="destination-location">
                  <MapPin size={13} />
                  {destination.region}
                </span>

                <div className="destination-content">
                  <span className="destination-explore-label">
                    <Compass size={14} />
                    DISCOVER THE DESTINATION
                  </span>

                  <h3>{destination.title}</h3>

                  <span className="destination-explore">
                    Explore destination
                    <span className="destination-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="destination-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="destination-bottom-icon">
            <Sparkles size={22} />
          </div>

          <div className="destination-bottom-text">
            <h3>Your next favourite place is waiting.</h3>
            <p>Let us help you turn your travel dreams into real experiences.</p>
          </div>

          <Link href="/booking" className="destination-plan-btn">
            Plan Your Journey
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
