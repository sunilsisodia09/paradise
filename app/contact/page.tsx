import PageHero from "@/components/Common/PageHero";
import BookingForm from "@/components/Booking/BookingForm";
import { company } from "@/data/company";
import "./contact.css";
export default function ContactPage(){return <><PageHero eyebrow="GET IN TOUCH" title="Tell us where you'd like to go." description="Have a destination in mind or need help choosing? Send us your enquiry."/><section className="section"><div className="container contact-grid"><div><span className="eyebrow">CONTACT DETAILS</span><h2 className="section-title">Let's start with a conversation.</h2><p className="section-copy">Share a few details about your travel plans. We'll use them to understand what you need.</p><div className="contact-detail"><b>Email</b><span>{company.email}</span></div><div className="contact-detail"><b>Phone</b><span>{company.phone}</span></div><div className="contact-detail"><b>Location</b><span>{company.address}</span></div></div><BookingForm/></div></section></>}
