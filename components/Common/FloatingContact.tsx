
"use client";

import Link from "next/link";
import {
  Phone,
  MessageCircle,
  FileText,
} from "lucide-react";

import "./FloatingContact.css";

// Replace with your actual WhatsApp/call number
const PHONE_NUMBER = "91XXXXXXXXXX";

// Keep your brochure PDF inside public/pdf/
const PDF_PATH = "/pdf/travel-packages.pdf";

export default function FloatingContact() {
  return (
    <div className="floating-contact">

      <Link
        href={`tel:+${PHONE_NUMBER}`}
        className="floating-contact-btn call-btn"
        aria-label="Call us"
        title="Call us"
      >
        <Phone size={21} />
      </Link>

      <Link
        href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
          "Hello, I would like to know about your travel packages."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact-btn whatsapp-btn"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={23} />
      </Link>

      <Link
        href={PDF_PATH}
        target="_blank"
        className="floating-contact-btn pdf-btn"
        aria-label="View travel packages PDF"
        title="Package PDF"
      >
        <FileText size={21} />
      </Link>

    </div>
  );
}
