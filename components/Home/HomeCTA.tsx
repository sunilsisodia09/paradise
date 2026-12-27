
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Plane,
  Sparkles,
} from "lucide-react";

import BookingCTA from "@/components/Common/BookingCTA";
import "./HomeCTA.css";

export default function HomeCTA() {
  return (
    <section className="home-cta-section">
      <div className="home-cta-container">

        {/* Main promotional panel */}
        <motion.div
          className="home-cta-hero"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="home-cta-image" />

          <div className="home-cta-overlay" />

          <div className="home-cta-decoration">
            <div className="home-cta-orbit">
              <span />
            </div>
            <Plane size={35} />
          </div>

          <div className="home-cta-hero-content">
            <motion.div
              className="home-cta-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles size={15} />
              <span>YOUR JOURNEY STARTS HERE</span>
            </motion.div>

            <h2>
              Don't Just
              <br />
              Dream About
              <br />
              <span>Travelling.</span>
              <br />
              Go Live It.
            </h2>

            <p>
              Beautiful destinations. Unforgettable experiences.
              Thoughtfully planned journeys that turn your travel
              dreams into memories.
            </p>

            <div className="home-cta-location">
              <MapPin size={17} />
              <span>EXPLORE THE WORLD, YOUR WAY</span>
            </div>

            <div className="home-cta-discover">
              <span>LET'S PLAN YOUR NEXT ADVENTURE</span>
              <ArrowDownRight size={19} />
            </div>
          </div>

          <div className="home-cta-side-label">
            JOURNEYS MADE MEMORABLE
          </div>
        </motion.div>

        {/* Booking area */}
        <motion.div
          className="home-cta-booking-panel"
          initial={{ opacity: 0, y: 55 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="home-cta-booking-heading">
            <div>
              <span className="home-cta-booking-label">
                <Compass size={15} />
                START YOUR JOURNEY
              </span>

              <h3>
                Where would you
                <span> like to go?</span>
              </h3>

              <p>
                Tell us your travel plans. Let's create something
                unforgettable together.
              </p>
            </div>

            <div className="home-cta-booking-icon">
              <ArrowUpRight size={25} />
            </div>
          </div>

          <div className="home-cta-booking-form">
            <BookingCTA />
          </div>

          <div className="home-cta-booking-footer">
            <span>YOUR NEXT ADVENTURE IS CLOSER THAN YOU THINK.</span>
            <Sparkles size={16} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
