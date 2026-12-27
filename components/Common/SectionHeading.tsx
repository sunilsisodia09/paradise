
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import "./SectionHeading.css";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`section-heading section-heading-${align}`}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 25,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <span className="section-heading-eyebrow">
        <Sparkles size={15} strokeWidth={1.8} />
        {eyebrow}
      </span>

      <h2 className="section-title">{title}</h2>

      {description && (
        <p className="section-copy">{description}</p>
      )}

      <div className="section-heading-decoration">
        <span />
        <span />
        <span />
      </div>
    </motion.div>
  );
}
