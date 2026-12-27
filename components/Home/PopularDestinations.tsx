
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Compass,
  Sparkles,
} from "lucide-react";

import { destinations } from "@/data/destinations";
import SectionHeading from "@/components/Common/SectionHeading";

import "./PopularDestinations.css";

export default function PopularDestinations() {
  const reduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 50,
      rotateX: reduceMotion ? 0 : 7,
      scale: reduceMotion ? 1 : 0.96,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      className="tp-popular-destinations"
      aria-label="Popular travel destinations"
    >
      <div className="tp-pd-container">

        {/* Heading */}
        <motion.div
          className="tp-pd-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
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

        {/* Destination Grid */}
        <motion.div
          className="tp-pd-grid"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.13,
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
              className={`tp-pd-card tp-pd-card-${index % 4}`}
              variants={cardVariants}
              style={{ transformPerspective: 1100 }}
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -10,
                      transition: { duration: 0.3 },
                    }
              }
            >
              <Link
                href={`/destinations/${destination.slug}`}
                className="tp-pd-card-link"
                aria-label={`Explore ${destination.title}`}
              >
                {/* Image */}
                <div className="tp-pd-image-wrap">
                  <Image
                    src={destination.image}
                    alt={destination.title}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    className="tp-pd-image"
                    priority={index < 2}
                  />
                </div>

                {/* Overlay */}
                <div className="tp-pd-overlay" />

                {/* Number */}
                <span className="tp-pd-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Region */}
                <span className="tp-pd-location">
                  <MapPin size={13} />
                  {destination.region}
                </span>

                {/* Content */}
                <div className="tp-pd-content">
                  <span className="tp-pd-eyebrow">
                    <Compass size={14} />
                    DISCOVER THE DESTINATION
                  </span>

                  <h3>{destination.title}</h3>

                  <span className="tp-pd-explore">
                    <span>Explore destination</span>

                    <span className="tp-pd-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="tp-pd-bottom"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="tp-pd-bottom-icon">
            <Sparkles size={23} />
          </div>

          <div className="tp-pd-bottom-text">
            <h3>Your next favourite place is waiting.</h3>
            <p>
              Let us help you turn your travel dreams into real experiences.
            </p>
          </div>

          <Link href="/booking" className="tp-pd-plan-btn">
            Plan Your Journey
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
