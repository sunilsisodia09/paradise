
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Mountain } from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./pilgrimage.css";

const dhamList = [
  {
    slug: "yamunotri",
    title: "Yamunotri Dham",
    subtitle: "The Origin of River Yamuna",
    description:
      "Visit the sacred source of the Yamuna River, surrounded by the peaceful beauty of the Garhwal Himalayas.",
    image: "/images/pilgrimage/yamunotri.jpg",
    number: "01",
  },
  {
    slug: "gangotri",
    title: "Gangotri Dham",
    subtitle: "The Sacred Origin of Ganga",
    description:
      "Experience the spiritual atmosphere of Gangotri, one of the most revered pilgrimage destinations in Uttarakhand.",
    image: "/images/pilgrimage/gangotri.jpg",
    number: "02",
  },
  {
    slug: "kedarnath",
    title: "Kedarnath Dham",
    subtitle: "The Abode of Lord Shiva",
    description:
      "Discover the divine Kedarnath Temple, nestled among magnificent Himalayan peaks.",
    image: "/images/pilgrimage/kedarnath.jpg",
    number: "03",
  },
  {
    slug: "badrinath",
    title: "Badrinath Dham",
    subtitle: "The Abode of Lord Vishnu",
    description:
      "Seek blessings at the sacred Badrinath Temple, surrounded by the majestic Himalayan landscape.",
    image: "/images/pilgrimage/badrinath.jpg",
    number: "04",
  },
];

export default function PilgrimagePage() {
  return (
    <main className="pilgrimage-page">
      <PageHero
        eyebrow="CHAR DHAM YATRA"
        title="Explore the Four Sacred Dhams."
        description="Discover Yamunotri, Gangotri, Kedarnath and Badrinath. Explore each sacred destination and plan your spiritual journey across Uttarakhand."
      />

      <section className="pilgrimage-section">
        <div className="pilgrimage-container">
          <div className="pilgrimage-heading">
            <span className="pilgrimage-eyebrow">
              <Mountain size={16} />
              THE FOUR SACRED DHAMS
            </span>

            <h2>
              Your journey of faith
              <span> begins here.</span>
            </h2>

            <p>
              Explore all four holy destinations of Uttarakhand and find
              information to help plan your pilgrimage.
            </p>
          </div>

          <div className="pilgrimage-grid">
            {dhamList.map((dham) => (
              <article className="pilgrimage-card" key={dham.slug}>
                <div className="pilgrimage-card-image">
                  <Image
                    src={dham.image}
                    alt={dham.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  />

                  <div className="pilgrimage-image-overlay" />

                  <span className="pilgrimage-number">
                    {dham.number}
                  </span>

                  <span className="pilgrimage-location">
                    <MapPin size={14} />
                    Uttarakhand, India
                  </span>
                </div>

                <div className="pilgrimage-card-content">
                  <span className="pilgrimage-card-category">
                    SACRED PILGRIMAGE
                  </span>

                  <h3>{dham.title}</h3>

                  <h4>{dham.subtitle}</h4>

                  <p>{dham.description}</p>

                  <Link
                    href={`/pilgrimage/${dham.slug}`}
                    className="pilgrimage-explore-btn"
                  >
                    Explore Destination
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="pilgrimage-bottom">
            <div>
              <h3>Ready to plan your Char Dham Yatra?</h3>
              <p>
                Enquire about your journey, travel arrangements and
                accommodation options.
              </p>
            </div>

            <Link href="/booking" className="pilgrimage-bottom-btn">
              Plan Your Yatra
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
