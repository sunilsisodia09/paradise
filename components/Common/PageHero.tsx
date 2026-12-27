
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import "./PageHero.css";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
}

export default function PageHero({
  eyebrow = "TRAVEL, YOUR WAY",
  title,
  description,
}: PageHeroProps) {
  const reduceMotion = useReducedMotion();

  const transition = {
    duration: reduceMotion ? 0 : 0.75,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section className="page-hero">
      {/* Background decorations */}
      <div className="page-hero-bg-glow" />
      <div className="page-hero-shape page-hero-shape-one" />
      <div className="page-hero-shape page-hero-shape-two" />
      <div className="page-hero-grid" />

      <div className="container page-hero-container">
        {/* Main content */}
        <motion.div
          className="page-hero-content"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
        >
          <span className="page-hero-eyebrow">
            <Compass size={16} strokeWidth={1.8} />
            {eyebrow}
          </span>

          <h1>{title}</h1>

          <p className="page-hero-description">{description}</p>

          <div className="page-hero-actions">
            <Link href="/booking" className="page-hero-button">
              <span>Plan your journey</span>
              <span className="page-hero-button-icon">
                <ArrowUpRight size={19} />
              </span>
            </Link>

            <span className="page-hero-note">
              Your next great memory starts here.
            </span>
          </div>
        </motion.div>

        {/* Decorative compass */}
        <motion.div
          className="page-hero-decoration"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.75, rotate: -25 }
          }
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ ...transition, delay: reduceMotion ? 0 : 0.2 }}
          aria-hidden="true"
        >
          <div className="page-hero-orbit orbit-one" />
          <div className="page-hero-orbit orbit-two" />

          <div className="page-hero-compass">
            <Compass size={76} strokeWidth={1} />
          </div>

          <span className="page-hero-decoration-dot dot-one" />
          <span className="page-hero-decoration-dot dot-two" />
          <span className="page-hero-decoration-dot dot-three" />
        </motion.div>
      </div>

      {/* Bottom information strip */}
      <div className="page-hero-bottom">
        <span>DISCOVER MORE</span>
        <span className="page-hero-bottom-line" />
        <span>JOURNEYS MADE MEMORABLE</span>
      </div>
    </section>
  );
}
