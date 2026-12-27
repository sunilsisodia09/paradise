
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
  Sparkles,
} from "lucide-react";

import { packages } from "@/data/packages";
import "./FeaturedPackages.css";

export default function FeaturedPackages() {
  const featuredPackages = packages.slice(0, 6);

  return (
    <section className="featured-packages">
      <div className="featured-packages-bg" />

      <div className="container featured-packages-container">
        {/* Section Heading */}
        <motion.div
          className="featured-packages-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="featured-eyebrow">
            <Sparkles size={15} />
            EXPLORE OUR TOURS
          </span>

          <div className="featured-heading-row">
            <div>
              <h2>
                Discover Your Next
                <span> Great Journey</span>
              </h2>

              <p>
                Handpicked destinations and memorable experiences
                designed to make every journey special.
              </p>
            </div>

            <Link href="/packages" className="featured-view-all">
              View All Packages
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>

        {/* Package Cards */}
        <div className="featured-packages-grid">
          {featuredPackages.map((item, index) => (
            <motion.article
              className="featured-package-card"
              key={item.slug}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
              }}
            >
              <Link
                href={`/packages/${item.slug}`}
                className="featured-package-image"
                aria-label={`Explore ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className="featured-package-img"
                />

                <div className="featured-image-overlay" />

                <span className="featured-duration">
                  <Clock3 size={14} />
                  {item.duration}
                </span>

                <span className="featured-image-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </Link>

              <div className="featured-package-content">
                <div className="featured-package-location">
                  <MapPin size={15} />
                  <span>{item.location}</span>
                </div>

                <h3>
                  <Link href={`/packages/${item.slug}`}>
                    {item.title}
                  </Link>
                </h3>

                <p className="featured-package-description">
                  {item.description}
                </p>

                <div className="featured-package-bottom">
                  <div className="featured-package-price">
                    <span>Starting from</span>
                    <strong>{item.price}</strong>
                  </div>

                  <Link
                    href={`/packages/${item.slug}`}
                    className="featured-explore-link"
                    aria-label={`View ${item.title}`}
                  >
                    Explore
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="featured-packages-cta"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="featured-cta-content">
            <span>YOUR NEXT ADVENTURE STARTS HERE</span>
            <h3>Let&apos;s plan a journey worth remembering.</h3>
          </div>

          <Link href="/contact" className="featured-cta-button">
            Plan Your Trip
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
