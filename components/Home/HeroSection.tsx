
"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

import {
  ArrowRight,
  Play,
  Compass,
  MapPin,
  MoveDown,
} from "lucide-react";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import FlightScene from "./FlightScene";
import "./HeroSection.css";

export default function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [5, -5]),
    { stiffness: 100, damping: 20 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-6, 6]),
    { stiffness: 100, damping: 20 }
  );

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* BACKGROUND */}
      <motion.div
        className="hero-image"
        initial={{ scale: 1.16 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />

      <div className="hero-overlay" />

      {/* DECORATIVE GLOW */}
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      {/* ONLY HELICOPTER */}
      <FlightScene />

      <div className="container hero-container">
        <div className="hero-content">

          {/* EYEBROW */}
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="kicker-icon">
              <Compass size={16} />
            </span>

            FIND YOUR OWN WAY

            <span className="kicker-line" />
          </motion.div>

          {/* HEADING */}
          <h1>
            <motion.span
              className="hero-heading-line"
              initial={{ opacity: 0, y: 65, rotateX: -25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Go beyond.
            </motion.span>

            <motion.span
              className="hero-heading-line hero-heading-highlight"
              initial={{ opacity: 0, y: 65, rotateX: -25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <em>Feel more.</em>
            </motion.span>
          </h1>

          {/* DESCRIPTION */}
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            Thoughtfully planned journeys for curious minds,
            open hearts and unforgettable memories.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
          >
            <Link href="/packages" className="hero-primary-btn">
              <span>Explore journeys</span>

              <span className="hero-btn-icon">
                <ArrowRight size={19} />
              </span>
            </Link>

            <Link href="/about" className="hero-story-link">
              <span className="story-play">
                <Play size={15} fill="currentColor" />
              </span>

              <span>Discover our story</span>
            </Link>
          </motion.div>

          {/* FLOATING DESTINATION CARD */}
          <motion.div
            className="hero-floating-card"
            style={{
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }}
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.1,
              delay: 0.8,
              ease: "easeOut",
            }}
          >
       

            <div className="floating-card-title">
              Somewhere
              <br />
              <span>Beautiful.</span>
            </div>

            <div className="floating-card-bottom">
              <span>Discover the extraordinary</span>
              <ArrowRight size={17} />
            </div>
          </motion.div>
        </div>

        {/* BOTTOM INFORMATION */}
        <motion.div
          className="hero-foot"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <span>01 — DISCOVER THE WORLD</span>

          <span className="hero-foot-center">
            MADE FOR THE MOMENTS THAT MATTER
          </span>

          <a href="#discover" className="hero-scroll">
            SCROLL TO EXPLORE
            <MoveDown size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
