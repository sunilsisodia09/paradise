
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Mountain,
  CheckCircle2,
  Sparkles,
  Compass,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./pilgrimage-detail.css";

const dhamData = {
  yamunotri: {
    title: "Yamunotri Dham",
    subtitle: "The Sacred Origin of River Yamuna",
    location: "Uttarkashi district, Uttarakhand",
    image: "/images/pilgrimage/yamunotri.jpg",
    description:
      "Yamunotri Dham is one of the four sacred destinations of the Char Dham Yatra. Dedicated to Goddess Yamuna, the temple is nestled in the beautiful Garhwal Himalayas and is an important destination for devotees seeking a peaceful and spiritual journey.",
    highlights: [
      "Visit the sacred Yamunotri Temple dedicated to Goddess Yamuna.",
      "Experience the peaceful surroundings of the Garhwal Himalayas.",
      "Explore the traditional Char Dham pilgrimage route.",
      "Enjoy the scenic mountain landscape and spiritual atmosphere.",
      "Plan your journey according to current weather and road conditions.",
    ],
    journey:
      "The journey to Yamunotri includes travel through the Uttarkashi region, followed by the traditional approach to the temple. Trekking arrangements and local travel conditions should be checked before departure.",
  },

  gangotri: {
    title: "Gangotri Dham",
    subtitle: "The Sacred Abode of Goddess Ganga",
    location: "Uttarkashi district, Uttarakhand",
    image: "/images/pilgrimage/gangotri.jpg",
    description:
      "Gangotri Dham is one of the four sacred Char Dham destinations in Uttarakhand. Dedicated to Goddess Ganga, the temple stands beside the Bhagirathi River amid the magnificent Himalayan landscape. It is an important spiritual destination for pilgrims from across India.",
    highlights: [
      "Visit the sacred Gangotri Temple dedicated to Goddess Ganga.",
      "Experience the spiritual atmosphere of the Himalayas.",
      "Explore the beautiful Bhagirathi valley.",
      "Enjoy the scenic surroundings of the Gangotri region.",
      "Check current temple schedules and travel advisories before departure.",
    ],
    journey:
      "The journey to Gangotri passes through the scenic Uttarkashi region and the Bhagirathi valley. Plan your travel according to road conditions, weather updates and temple schedules.",
  },
};

type DhamSlug = keyof typeof dhamData;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(dhamData).map((slug) => ({ slug }));
}

export default async function DhamDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(dhamData, slug)) {
    notFound();
  }

  const dham = dhamData[slug as DhamSlug];

  return (
    <main className="pilgrimage-detail-page">
      <PageHero
        eyebrow="CHAR DHAM PILGRIMAGE"
        title={dham.title}
        description={dham.subtitle}
      />

      <section className="section pilgrimage-detail-section">
        <div className="container">
          <div className="pilgrimage-detail-panel">

            <div className="pilgrimage-detail-top">
              <span className="pilgrimage-detail-eyebrow">
                <Mountain size={17} />
                SACRED PILGRIMAGE DESTINATION
              </span>

              <span className="pilgrimage-detail-location">
                <MapPin size={18} />
                {dham.location}
              </span>
            </div>

            <div className="pilgrimage-detail-content">
              <div className="pilgrimage-detail-image">
                <img
                  src={dham.image}
                  alt={dham.title}
                />

                <div className="pilgrimage-detail-image-label">
                  <Sparkles size={16} />
                  Explore the Himalayas
                </div>
              </div>

              <div className="pilgrimage-detail-information">
                <span className="pilgrimage-detail-small-heading">
                  DISCOVER THE DESTINATION
                </span>

                <h2>{dham.title}</h2>

                <h3>{dham.subtitle}</h3>

                <p className="pilgrimage-detail-description">
                  {dham.description}
                </p>

                <div className="pilgrimage-detail-highlights">
                  <h3>Highlights of Your Visit</h3>

                  {dham.highlights.map((item) => (
                    <div
                      key={item}
                      className="pilgrimage-detail-highlight"
                    >
                      <CheckCircle2 size={19} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pilgrimage-detail-journey">
              <div className="pilgrimage-detail-journey-icon">
                <Compass size={25} />
              </div>

              <div>
                <h3>Plan Your Pilgrimage Journey</h3>
                <p>{dham.journey}</p>
              </div>
            </div>

            <div className="pilgrimage-detail-notice">
              <strong>Important Travel Information</strong>
              <p>
                Weather, road conditions, registration requirements and
                temple schedules can change. Check official advisories
                before starting your journey.
              </p>
            </div>

            <div className="pilgrimage-detail-actions">
              <Link
                href="/pilgrimage"
                className="pilgrimage-detail-back"
              >
                <ArrowLeft size={17} />
                All Pilgrimage Destinations
              </Link>

              <Link
                href="/booking"
                className="pilgrimage-detail-book"
              >
                Plan Your Yatra
                <ArrowUpRight size={18} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
