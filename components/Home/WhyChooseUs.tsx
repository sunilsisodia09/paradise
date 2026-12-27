
"use client";

import {
  Compass,
  Headset,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/Common/SectionHeading";
import "./WhyChooseUs.css";

const items = [
  {
    number: "01",
    title: "Personal Travel Planning",
    description:
      "Journeys designed around your interests, budget and comfort.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Reliable Support",
    description:
      "Helpful coordination and support throughout your travel planning.",
    icon: Headset,
  },
  {
    number: "03",
    title: "Memorable Experiences",
    description:
      "Discover beautiful destinations and experiences worth remembering.",
    icon: Sparkles,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="container">
        <div className="why-heading">
          <SectionHeading
            eyebrow="THE DIFFERENCE"
            title="A Better Way to Get There."
            description="Thoughtful planning, dependable support and memorable journeys. Everything you need for a better travel experience."
          />
        </div>

        <div className="why-grid">
          <motion.div
            className="why-visual"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="why-image">
              <div className="why-image-content">
                <span>TRAVEL • EXPLORE • EXPERIENCE</span>
                <h3>
                  Your Journey.
                  <br />
                  Your Story.
                </h3>
                <p>Explore more. Worry less. Make every journey count.</p>
              </div>

              <div className="why-image-icon">
                <Compass size={25} />
              </div>
            </div>

            <motion.div
              className="why-floating-note"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles size={18} />
              <div>
                <strong>Made Around You</strong>
                <span>Personal travel experiences</span>
              </div>
            </motion.div>
          </motion.div>

          <div className="why-list">
            {items.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="why-card"
                  key={item.number}
                  initial={{ opacity: 0, y: 35, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                >
                  <div className="why-icon">
                    <Icon size={22} />
                  </div>

                  <div className="why-card-content">
                    <span>{item.number} / WHY CHOOSE US</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight className="why-arrow" size={20} />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
