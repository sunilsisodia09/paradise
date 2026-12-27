
"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  Phone,
  Plane,
  Hotel,
  FileText,
  Map,
  Mountain,
  Send,
  Car,
  Bus,
  Shield,
} from "lucide-react";

import { motion } from "framer-motion";
import type { Service } from "@/types/service";

import "./ServiceCard.css";

const PHONE_NUMBER = "91XXXXXXXXXX";

const serviceVisuals = [
  {
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85",
    icon: Plane,
  },
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    icon: Hotel,
  },
  {
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=85",
    icon: FileText,
  },
  {
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",
    icon: Map,
  },
  {
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
    icon: Mountain,
  },
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
    icon: Send,
  },
  {
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    icon: Car,
  },
  {
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85",
    icon: Bus,
  },
  {
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85",
    icon: Shield,
  },
];

export default function ServiceCard({
  service,
}: {
  service: Service;
}) {
  const index = Math.max(
    0,
    [
      "flights",
      "hotels",
      "visa-assistance",
      "tour-packages",
      "pilgrim-tours",
      "charter-bookings",
      "cab-transfers",
      "bus-train-bookings",
      "travel-insurance",
    ].indexOf(service.slug)
  );

  const visual = serviceVisuals[index % serviceVisuals.length];
  const Icon = visual.icon;

  return (
    <motion.article
      className="premium-service-card"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      whileHover={{
        y: -9,
        transition: { duration: 0.3 },
      }}
    >
      <Link
        href={`/services/${service.slug}`}
        className="premium-service-image"
        style={{ backgroundImage: `url("${visual.image}")` }}
        aria-label={`Explore ${service.title}`}
      >
        <div className="premium-service-overlay" />

        <span className="premium-service-tag">
          TRAVEL SUPPORT
        </span>

        <span className="premium-service-icon">
          <Icon size={25} strokeWidth={1.8} />
        </span>

        <span className="premium-service-arrow">
          <ArrowUpRight size={21} />
        </span>
      </Link>

      <div className="premium-service-content">
        <Link
          href={`/services/${service.slug}`}
          className="premium-service-title"
        >
          <h3>{service.title}</h3>
        </Link>

        <p>{service.description}</p>

        <div className="premium-service-footer">
          <Link
            href={`/services/${service.slug}`}
            className="premium-service-explore"
          >
            Explore Service
            <ArrowUpRight size={16} />
          </Link>

          <div className="premium-service-actions">
            <Link
              href="/booking"
              className="premium-service-book"
              title="Book Now"
              aria-label={`Book ${service.title}`}
            >
              <CalendarCheck size={17} />
            </Link>

            <a
              href={`tel:+${PHONE_NUMBER}`}
              className="premium-service-call"
              title="Call Us"
              aria-label={`Call about ${service.title}`}
            >
              <Phone size={17} />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
