
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  MapPin,
  Sparkles,
} from "lucide-react";

import { motion } from "framer-motion";
import SectionHeading from "@/components/Common/SectionHeading";

import "./AboutSection.css";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function AboutSection() {
  return (
    <section className="about-section section">
      <div className="container about-grid">

        {/* LEFT IMAGE */}
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="about-photo">
            <Image
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful mountain lake surrounded by nature"
              fill
              priority={false}
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>

          <div className="about-image-overlay" />

          {/* IMAGE LABEL */}
          <motion.div
            className="about-image-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <span className="about-label-icon">
              <MapPin size={17} />
            </span>

            <div>
              <span className="about-label-small">
                FIND YOUR ESCAPE
              </span>
              <strong>Explore the world</strong>
            </div>
          </motion.div>

          {/* FLOATING BADGE */}
          <motion.div
            className="about-floating-badge"
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.7,
              duration: 0.7,
              ease: "backOut",
            }}
          >
            <Compass size={23} />
            <span>Journeys<br />with meaning</span>
          </motion.div>

          <div className="about-image-decoration" />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <span className="about-eyebrow">
              <Sparkles size={15} />
              A LITTLE ABOUT US
            </span>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading
              eyebrow=""
              title="Travel is not just about places. It's about how they make you feel."
              description="We believe every journey should feel personal. From the first idea to the final goodbye, we're here to make planning simpler and experiences richer."
            />
          </motion.div>

          <motion.div
            className="about-divider"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          />

          <motion.div
            className="about-highlight"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="about-highlight-icon">
              <Compass size={21} />
            </div>

            <div>
              <h3>Made around your journey</h3>
              <p>
                Thoughtful travel planning, meaningful experiences
                and memories worth keeping.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <Link
              href="/about"
              className="about-link"
            >
              <span>Discover our story</span>
              <span className="about-link-icon">
                <ArrowUpRight size={19} />
              </span>
            </Link>
          </motion.div>

          <motion.span
            className="about-side-note"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            JOURNEYS MADE MEMORABLE
          </motion.span>
        </motion.div>

      </div>
    </section>
  );
}
