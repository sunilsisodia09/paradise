
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass } from "lucide-react";
import "./Loader.css";

export default function Loader() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="travel-loader">
      <div className="travel-loader-content">
        <motion.div
          className="travel-loader-icon"
          animate={
            reduceMotion
              ? {}
              : { rotate: 360 }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Compass size={38} strokeWidth={1.5} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          TRAVEL <span>PARADISE</span>
        </motion.h2>

        <p>JOURNEYS MADE MEMORABLE</p>

        <div className="travel-loader-track">
          <motion.div
            className="travel-loader-progress"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <span className="travel-loader-caption">
          Preparing your journey...
        </span>
      </div>

      <div className="travel-loader-circle circle-one" />
      <div className="travel-loader-circle circle-two" />
    </div>
  );
}
