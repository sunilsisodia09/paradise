"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import "./BookingCTA.css";

export default function BookingCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="booking-cta">
      <div className="booking-cta-glow booking-cta-glow-one" />
      <div className="booking-cta-glow booking-cta-glow-two" />

      <div className="container booking-cta-container">
        <motion.div
          className="booking-cta-content"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="booking-cta-eyebrow">
            <Sparkles size={15} />
            READY WHEN YOU ARE
          </span>

          <h2>
            Let's make your next trip <span>unforgettable.</span>
          </h2>

          <p>
            Tell us where you want to go. We'll help you plan every detail
            of a journey worth remembering.
          </p>

          <div className="booking-cta-trust">
            <span />
            Your journey starts with one simple step.
          </div>
        </motion.div>

        <motion.div
          className="booking-cta-action"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <motion.div
            className="booking-cta-compass"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          >
            <Compass size={76} strokeWidth={0.8} />
          </motion.div>

          <Link href="/booking" className="booking-cta-button">
            <span>Start planning</span>
            <ArrowUpRight size={19} />
          </Link>

          <span className="booking-cta-note">LET'S PLAN SOMETHING AMAZING</span>
        </motion.div>
      </div>
    </section>
  );
}