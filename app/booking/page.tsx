"use client";

import { motion } from "framer-motion";
import { CalendarCheck, ShieldCheck, Headset } from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import BookingForm from "@/components/Booking/BookingForm";

import "./booking.css";

export default function BookingPage() {
  return (
    <main className="booking-page">
      <PageHero
        eyebrow="PLAN YOUR TRIP"
        title="Your next journey starts here."
        description="Share your travel details with us and our team will help you plan your next memorable journey."
      />

      <section className="booking-section">
        <div className="container booking-layout">
          <motion.div
            className="booking-content"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="booking-eyebrow">START YOUR JOURNEY</span>

            <h2>
              Let's plan your
              <span> perfect trip.</span>
            </h2>

            <p className="booking-description">
              Tell us a little about your travel plans. Fill in the booking
              enquiry form and our team can get in touch to discuss your
              requirements.
            </p>

            <div className="booking-benefits">
              <div className="booking-benefit">
                <div className="booking-benefit-icon">
                  <CalendarCheck size={23} />
                </div>
                <div>
                  <h3>Personalised Travel Planning</h3>
                  <p>Travel suggestions based on your requirements.</p>
                </div>
              </div>

              <div className="booking-benefit">
                <div className="booking-benefit-icon">
                  <Headset size={23} />
                </div>
                <div>
                  <h3>Travel Assistance</h3>
                  <p>Support with your travel-related enquiries.</p>
                </div>
              </div>

              <div className="booking-benefit">
                <div className="booking-benefit-icon">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h3>Convenient Enquiry Process</h3>
                  <p>Share your details and discuss the next steps.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="booking-form-container"
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="booking-form-heading">
              <span>BOOKING ENQUIRY</span>
              <h2>Plan Your Trip</h2>
              <p>Complete the form below to get started.</p>
            </div>

            <BookingForm />
          </motion.div>
        </div>
      </section>
    </main>
  );
}