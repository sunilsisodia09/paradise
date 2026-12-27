
"use client";

import { motion } from "framer-motion";
import {
  Plane,
  BusFront,
  Globe2,
  Compass,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";
import "./ScrollBusRoute.css";

function HelicopterIcon() {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 32h28c7 0 12 5 12 11v2H23c-7 0-12-5-12-11v-2Z" />
      <path d="M41 32 47 23h7l-1 9" />
      <path d="M47 23H29" />
      <path d="M34 23V16" />
      <path d="M17 16h36" />
      <path d="M52 16v-5" />
      <path d="M25 45v5" />
      <path d="M43 45v5" />
      <path d="M20 50h30" />
      <path d="M53 39h7" />
      <path d="M60 35v8" />
    </svg>
  );
}

export default function ScrollBusRoute() {
  return (
    <section className="simple-travel-section">
      <div className="simple-travel-bg">
        <span className="travel-orb orb-one" />
        <span className="travel-orb orb-two" />
        <span className="travel-orb orb-three" />
      </div>

      <div className="simple-travel-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="simple-travel-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="simple-travel-eyebrow">
            <Sparkles size={16} />
            YOUR NEXT ADVENTURE STARTS HERE
          </span>

          <h2>
            The world is waiting.
            <br />
            <span>Let's explore it together.</span>
          </h2>

          <p>
            Discover beautiful destinations, create unforgettable
            memories, and experience journeys designed around you.
            Your next adventure is just one step away.
          </p>

          <div className="simple-travel-buttons">
            <Link
              href="/destinations"
              className="simple-travel-primary"
            >
              Explore Destinations
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="simple-travel-secondary"
            >
              Plan Your Journey
            </Link>
          </div>

          <div className="simple-travel-features">
            <div>
              <Globe2 size={21} />
              <span>Explore More</span>
            </div>

            <div>
              <Compass size={21} />
              <span>Travel Freely</span>
            </div>

            <div>
              <Plane size={21} />
              <span>Travel Comfortably</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT CIRCULAR ANIMATION */}
        <motion.div
          className="simple-travel-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="orbit-ring orbit-ring-three" />

          {/* AEROPLANE */}
          <motion.div
            className="orbit-path orbit-plane"
            animate={{ rotate: 360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="orbit-icon orbit-plane-icon">
              <Plane size={27} />
            </div>
          </motion.div>

          {/* BUS */}
          <motion.div
            className="orbit-path orbit-bus"
            animate={{ rotate: -360 }}
            transition={{
              duration: 17,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="orbit-icon orbit-bus-icon">
              <BusFront size={27} />
            </div>
          </motion.div>

          {/* HELICOPTER */}
          <motion.div
            className="orbit-path orbit-helicopter"
            animate={{ rotate: 360 }}
            transition={{
              duration: 21,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="orbit-icon orbit-helicopter-icon">
              <HelicopterIcon />
            </div>
          </motion.div>

          {/* CENTER */}
          <div className="travel-center-content">
            <span>TRAVEL</span>
            <strong>BEYOND</strong>
            <small>ORDINARY</small>
          </div>

          <motion.span
            className="travel-decoration-dot dot-one"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />

          <motion.span
            className="travel-decoration-dot dot-two"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
