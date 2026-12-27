
"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";
import ServiceCard from "./ServiceCard";
import { Sparkles } from "lucide-react";

import "./ServiceGrid.css";

export default function ServiceGrid() {
  return (
    <section className="service-grid-section">
      <div className="service-grid-container">

        <motion.div
          className="service-grid-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="service-grid-eyebrow">
            <Sparkles size={15} />
            EXPLORE OUR SERVICES
          </span>

          <h2>
            Everything You Need for
            <span> A Perfect Journey.</span>
          </h2>

          <p>
            From flight bookings and comfortable stays to unforgettable
            adventures, we take care of every detail of your travel.
          </p>
        </motion.div>

        <motion.div
          className="service-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              className="service-grid-item"
              variants={{
                hidden: {
                  opacity: 0,
                  y: 45,
                  rotateX: 8,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  transition: {
                    duration: 0.65,
                    ease: "easeOut",
                  },
                },
              }}
              style={{ transformPerspective: 1000 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>

        {services.length === 0 && (
          <div className="service-grid-empty">
            <p>Our travel services will be available soon.</p>
          </div>
        )}

      </div>
    </section>
  );
}
