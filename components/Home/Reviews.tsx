
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Play,
  X,
  MapPin,
  Quote,
  Star,
  Video,
} from "lucide-react";
import { motion } from "framer-motion";
import "./Reviews.css";

const videoTestimonials = [
  {
    name: "Rahul Sharma",
    location: "Delhi",
    title: "A Wonderful Rishikesh Experience",
    text: "Amazing trip planning, beautiful locations and excellent arrangements. Everything was managed perfectly.",
    video: "https://www.youtube.com/embed/VIDEO_ID_1",
    thumbnail: "/images/testimonials/review-1.jpg",
  },
  {
    name: "Priya Verma",
    location: "Dehradun",
    title: "Memorable Himalayan Holiday",
    text: "We had a wonderful family holiday. The arrangements, accommodation and travel experience were excellent.",
    video: "https://www.youtube.com/embed/VIDEO_ID_2",
    thumbnail: "/images/testimonials/review-2.jpg",
  },
  {
    name: "Amit Kumar",
    location: "Chandigarh",
    title: "Beautiful Kedarnath Yatra",
    text: "Our pilgrimage journey was comfortable and well organised. Thank you for making it memorable.",
    video: "https://www.youtube.com/embed/VIDEO_ID_3",
    thumbnail: "/images/testimonials/review-3.jpg",
  },
];

export default function Reviews() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="video-reviews-section">
      <div className="video-reviews-decoration video-decoration-one" />
      <div className="video-reviews-decoration video-decoration-two" />

      <div className="container video-reviews-container">
        {/* Heading */}
        <motion.div
          className="video-reviews-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="video-reviews-eyebrow">
            <Video size={16} />
            REAL STORIES. REAL EXPERIENCES.
          </span>

          <h2>
            Memories Worth
            <span> Sharing.</span>
          </h2>

          <p>
            Discover what our travellers say about their journeys.
            Their experiences inspire us to create more memorable adventures.
          </p>
        </motion.div>

        {/* Video Cards */}
        <div className="video-reviews-grid">
          {videoTestimonials.map((item, index) => (
            <motion.article
              className="video-review-card"
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.15,
              }}
            >
              <button
                type="button"
                className="video-review-thumbnail"
                onClick={() => setActiveVideo(item.video)}
                aria-label={`Play video testimonial from ${item.name}`}
              >
                <Image
                  src={item.thumbnail}
                  alt={`${item.name} travel testimonial`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className="video-review-image"
                />

                <span className="video-review-image-overlay" />

                <span className="video-review-play">
                  <Play size={25} fill="currentColor" />
                </span>

                <span className="video-review-label">
                  <Video size={14} />
                  VIDEO TESTIMONIAL
                </span>
              </button>

              <div className="video-review-content">
                <div className="video-review-stars" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} fill="currentColor" />
                  ))}
                </div>

                <h3>{item.title}</h3>

                <div className="video-review-quote">
                  <Quote size={18} />
                  <p>{item.text}</p>
                </div>

                <div className="video-review-customer">
                  <div className="video-review-avatar">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      <MapPin size={12} />
                      {item.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="video-review-modal"
          onClick={() => setActiveVideo(null)}
          role="presentation"
        >
          <button
            type="button"
            className="video-modal-close"
            onClick={() => setActiveVideo(null)}
            aria-label="Close video"
          >
            <X size={25} />
          </button>

          <div
            className="video-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <iframe
              src={`${activeVideo}?autoplay=1&rel=0`}
              title="Travel Paradise customer testimonial"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
