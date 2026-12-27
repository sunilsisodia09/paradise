"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Globe2,
  Plane,
  FileCheck,
  ClipboardList,
  ShieldCheck,
  Headphones,
  ArrowRight,
  CheckCircle2,
  BriefcaseBusiness,
  GraduationCap,
  Users,
  Stethoscope,
  Stamp,
  FileText,
  CalendarCheck,
  AlertCircle,
  MapPin,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingCTA from "@/components/Common/BookingCTA";

import "./visa-assistance.css";

const visaTypes = [
  {
    icon: Plane,
    title: "Tourist Visa",
    description:
      "Guidance for travellers planning holidays, sightseeing and leisure trips abroad.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Visa",
    description:
      "Understand visa requirements for eligible business meetings, conferences and professional visits.",
  },
  {
    icon: GraduationCap,
    title: "Student Visa",
    description:
      "Explore application information and documentation requirements for overseas education.",
  },
  {
    icon: Users,
    title: "Family & Visit Visa",
    description:
      "Assistance understanding visitor visa requirements for family visits and personal travel.",
  },
  {
    icon: Globe2,
    title: "Transit Visa",
    description:
      "Check whether a transit visa is required for your route, nationality and connecting journey.",
  },
  {
    icon: Stethoscope,
    title: "Medical Visa",
    description:
      "Guidance on general documentation requirements for travel related to medical treatment.",
  },
];

const documents = [
  "Valid passport and required blank pages",
  "Recent photographs meeting visa specifications",
  "Completed visa application form",
  "Travel itinerary and accommodation details, if required",
  "Financial documents, where applicable",
  "Supporting documents based on visa category",
];

const steps = [
  {
    number: "01",
    title: "Share Your Travel Plans",
    description:
      "Tell us your destination, nationality, purpose of travel and intended dates.",
  },
  {
    number: "02",
    title: "Understand Requirements",
    description:
      "Review the relevant visa category, document checklist and application process.",
  },
  {
    number: "03",
    title: "Prepare Your Documents",
    description:
      "Organise the required documents and check the application details carefully.",
  },
  {
    number: "04",
    title: "Submit Your Application",
    description:
      "Follow the relevant embassy, consulate or authorised visa application centre process.",
  },
];

export default function VisaAssistancePage() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reduceMotion ? 0 : 0.6,
      ease: "easeOut" as const,
    },
  };

  return (
    <main className="visa-assistance-page">
      <PageHero
        eyebrow="OUR SERVICES"
        title="Visa Assistance"
        description="Make your international travel planning easier with clear visa information, document guidance and assistance throughout the application process."
      />

      {/* INTRO */}
      <section className="va-intro section">
        <div className="container va-intro-grid">
          <motion.div className="va-intro-content" {...reveal}>
            <span className="va-label">
              <Globe2 size={16} />
              YOUR JOURNEY STARTS HERE
            </span>

            <h2>
              Get ready to explore
              <span> the world.</span>
            </h2>

            <p>
              Visa requirements can differ depending on your destination,
              nationality, purpose of travel and duration of stay.
              Understanding these requirements before applying can make
              your travel preparation more organised.
            </p>

            <p>
              Travel Paradise helps you understand general visa procedures,
              identify relevant documentation and prepare for the next
              application steps.
            </p>

            <div className="va-intro-points">
              <div>
                <CheckCircle2 />
                Visa requirement guidance
              </div>
              <div>
                <CheckCircle2 />
                Document checklist assistance
              </div>
              <div>
                <CheckCircle2 />
                Application process information
              </div>
            </div>

            <Link href="/booking" className="va-primary-btn">
              Get Visa Assistance <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="va-visual"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="va-visual-circle" />

            <div className="va-passport">
              <div className="va-passport-top">
                <Globe2 size={42} strokeWidth={1.4} />
                <span>TRAVEL DOCUMENT</span>
              </div>

              <div className="va-passport-line" />

              <div className="va-passport-bottom">
                <Stamp size={54} strokeWidth={1.2} />
                <div>
                  <strong>YOUR NEXT</strong>
                  <strong>DESTINATION</strong>
                </div>
              </div>
            </div>

            <div className="va-floating-card va-card-one">
              <span><FileCheck size={21} /></span>
              <div>
                <strong>Document Ready</strong>
                <small>Organise your checklist</small>
              </div>
            </div>

            <div className="va-floating-card va-card-two">
              <span><Plane size={21} /></span>
              <div>
                <strong>Explore the World</strong>
                <small>Plan your next journey</small>
              </div>
            </div>

            <div className="va-visual-dot va-dot-one" />
            <div className="va-visual-dot va-dot-two" />
          </motion.div>
        </div>
      </section>

      {/* VISA TYPES */}
      <section className="va-types section">
        <div className="container">
          <motion.div className="va-heading" {...reveal}>
            <span className="va-label">VISA CATEGORIES</span>
            <h2>
              Find guidance for
              <span> your travel purpose.</span>
            </h2>
            <p>
              Explore common visa categories and understand which type
              may apply to your travel plans.
            </p>
          </motion.div>

          <div className="va-types-grid">
            {visaTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="va-type-card"
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : index * 0.07,
                  }}
                >
                  <div className="va-type-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <Link href="/booking" aria-label={`Enquire about ${item.title}`}>
                    Enquire now <ArrowRight size={16} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="va-documents section">
        <div className="container va-documents-grid">
          <motion.div className="va-document-visual" {...reveal}>
            <div className="va-document-paper">
              <div className="va-paper-header">
                <FileText size={27} />
                <div>
                  <strong>DOCUMENT CHECKLIST</strong>
                  <span>TRAVEL PREPARATION</span>
                </div>
              </div>

              <div className="va-paper-divider" />

              {[1, 2, 3, 4, 5].map((item) => (
                <div className="va-paper-row" key={item}>
                  <CheckCircle2 size={18} />
                  <span />
                </div>
              ))}

              <div className="va-paper-stamp">
                <ShieldCheck size={27} />
                <span>PREPARED</span>
              </div>
            </div>

            <div className="va-document-badge">
              <ClipboardList size={25} />
              <div>
                <strong>Stay Organised</strong>
                <span>Prepare before applying</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="va-documents-content" {...reveal}>
            <span className="va-label">DOCUMENT PREPARATION</span>

            <h2>
              Prepare your documents
              <span> with confidence.</span>
            </h2>

            <p>
              The documents required for a visa application depend on the
              destination country, visa category and applicant's individual
              circumstances.
            </p>

            <div className="va-document-list">
              {documents.map((document) => (
                <div key={document}>
                  <CheckCircle2 size={19} />
                  <span>{document}</span>
                </div>
              ))}
            </div>

            <p className="va-document-note">
              This is a general checklist, not a complete list of requirements.
              Always follow the latest official instructions for your
              destination.
            </p>

            <Link href="/booking" className="va-primary-btn">
              Discuss Your Requirements <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="va-destinations section">
        <div className="container">
          <motion.div className="va-heading" {...reveal}>
            <span className="va-label">INTERNATIONAL TRAVEL</span>
            <h2>
              Planning to travel
              <span> overseas?</span>
            </h2>
            <p>
              Every destination has its own immigration rules. Check
              country-specific requirements before making travel arrangements.
            </p>
          </motion.div>

          <div className="va-destination-grid">
            <div className="va-destination-card va-destination-asia">
              <div className="va-destination-overlay">
                <MapPin size={18} />
                <h3>Asia</h3>
                <p>Explore visa requirements for destinations across Asia.</p>
              </div>
            </div>

            <div className="va-destination-card va-destination-europe">
              <div className="va-destination-overlay">
                <MapPin size={18} />
                <h3>Europe</h3>
                <p>Understand relevant European visa and entry procedures.</p>
              </div>
            </div>

            <div className="va-destination-card va-destination-middleeast">
              <div className="va-destination-overlay">
                <MapPin size={18} />
                <h3>Middle East</h3>
                <p>Review destination-specific visitor visa information.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="va-process section">
        <div className="container">
          <motion.div className="va-heading" {...reveal}>
            <span className="va-label">HOW IT WORKS</span>
            <h2>
              A clear process,
              <span> step by step.</span>
            </h2>
            <p>
              Get organised with a straightforward approach to your visa
              preparation.
            </p>
          </motion.div>

          <div className="va-process-grid">
            {steps.map((step, index) => (
              <motion.article
                className="va-process-card"
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : index * 0.09,
                }}
              >
                <span className="va-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="va-notice section">
        <div className="container">
          <div className="va-notice-box">
            <div className="va-notice-icon">
              <AlertCircle size={30} />
            </div>

            <div>
              <h2>Important visa information</h2>
              <p>
                Visa rules, fees, processing times, appointment availability
                and documentation requirements are determined by the relevant
                government authorities and may change without notice.
              </p>
              <p>
                Visa assistance does not guarantee approval or entry into
                another country. The final decision rests with the relevant
                embassy, consulate or immigration authority. Applicants should
                verify current requirements through official government
                sources before applying.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="va-support">
        <div className="container va-support-inner">
          <div className="va-support-icon">
            <Headphones size={34} />
          </div>

          <div className="va-support-content">
            <span>LET'S PLAN YOUR NEXT JOURNEY</span>
            <h2>Need help understanding visa requirements?</h2>
            <p>
              Share your destination and travel purpose with our team.
            </p>
          </div>

          <Link href="/booking" className="va-support-btn">
            Contact Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}