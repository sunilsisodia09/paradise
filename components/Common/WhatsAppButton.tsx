
"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { whatsappLink } from "@/lib/whatsapp";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="whatsapp-button-wrapper"
      initial={{ opacity: 0, scale: 0.7, x: 25 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: reduceMotion ? 0.1 : 0.6, delay: 0.5 }}
    >
      <Link
        className="whatsapp-button"
        href={whatsappLink(
          "Hello, I would like to enquire about a travel booking."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="whatsapp-button-tooltip">
          Chat with us
        </span>

        <span className="whatsapp-button-icon">
          <MessageCircle size={25} strokeWidth={2} />
        </span>

        <span className="whatsapp-button-pulse" />
      </Link>
    </motion.div>
  );
}
