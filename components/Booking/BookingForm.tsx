
"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { whatsappLink } from "@/lib/whatsapp";

import {
  Send,
  User,
  Phone,
  Mail,
  CalendarDays,
  MapPin,
  Users,
  ChevronDown,
  Check,
} from "lucide-react";

import "./BookingForm.css";

interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  travelDate: string;
  travellers: string;
  destination: string;
  message: string;
}

const travellerOptions = [
  { value: "1", label: "1 Traveller" },
  { value: "2", label: "2 Travellers" },
  { value: "3", label: "3 Travellers" },
  { value: "4", label: "4 Travellers" },
  { value: "5+", label: "5+ Travellers" },
];

function TravellerDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownId = useId();

  const selectedOption =
    travellerOptions.find((option) => option.value === value) ??
    travellerOptions[1];

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="booking-traveller-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className={`booking-traveller-trigger ${
          open ? "is-open" : ""
        }`}
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={dropdownId}
      >
        <span>{selectedOption.label}</span>

        <ChevronDown
          size={18}
          className={`booking-traveller-chevron ${
            open ? "rotated" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className="booking-traveller-menu"
          id={dropdownId}
          role="listbox"
          aria-label="Number of travellers"
        >
          {travellerOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={value === option.value}
              className={`booking-traveller-option ${
                value === option.value ? "selected" : ""
              }`}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              <span>{option.label}</span>

              {value === option.value && (
                <Check size={17} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BookingForm() {
  const [form, setForm] = useState<BookingFormData>({
    name: "",
    phone: "",
    email: "",
    travelDate: "",
    travellers: "2",
    destination: "",
    message: "",
  });

  const update = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const msg = `Hello Travel Paradise! I would like to enquire about a travel booking.

TRAVEL ENQUIRY

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Travel Date: ${form.travelDate || "Flexible"}
Travellers: ${
      travellerOptions.find((option) => option.value === form.travellers)
        ?.label || form.travellers
    }
Destination: ${form.destination}

Additional Details:
${form.message || "No additional details provided."}

Please share the available packages and details. Thank you!`;

    window.open(
      whatsappLink(msg),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="booking-form-header">
        <div>
          <span className="booking-form-eyebrow">
            YOUR NEXT ADVENTURE
          </span>

          <h3>Plan your journey</h3>

          <p>
            Share your travel preferences and let us help you
            create an unforgettable experience.
          </p>
        </div>

        <div className="booking-form-header-icon">
          <Send size={25} />
        </div>
      </div>

      <div className="booking-form-divider" />

      <div className="form-grid">
        <label className="booking-field">
          <span className="booking-field-label">
            <User size={15} />
            Full name <span className="required">*</span>
          </span>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={update}
            required
            autoComplete="name"
            placeholder="Enter your full name"
          />
        </label>

        <label className="booking-field">
          <span className="booking-field-label">
            <Phone size={15} />
            Phone number <span className="required">*</span>
          </span>

          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={update}
            required
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+\-\s()]{7,20}"
            placeholder="Enter your phone number"
          />
        </label>

        <label className="booking-field">
          <span className="booking-field-label">
            <Mail size={15} />
            Email address
          </span>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={update}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>

        <label className="booking-field">
          <span className="booking-field-label">
            <CalendarDays size={15} />
            Travel date
          </span>

          <input
            type="date"
            name="travelDate"
            value={form.travelDate}
            onChange={update}
          />
        </label>

        <div className="booking-field booking-traveller-field">
          <span className="booking-field-label">
            <Users size={15} />
            Number of travellers
          </span>

          <TravellerDropdown
            value={form.travellers}
            onChange={(value) =>
              setForm((prev) => ({
                ...prev,
                travellers: value,
              }))
            }
          />
        </div>

        <label className="booking-field">
          <span className="booking-field-label">
            <MapPin size={15} />
            Destination <span className="required">*</span>
          </span>

          <input
            type="text"
            name="destination"
            value={form.destination}
            onChange={update}
            required
            placeholder="Where would you like to go?"
          />
        </label>
      </div>

      <label className="booking-field booking-message-field">
        <span className="booking-field-label">
          Additional details
        </span>

        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={update}
          placeholder="Tell us about your travel plans, preferred hotels, budget or special requirements..."
        />
      </label>

      <div className="booking-form-footer">
        <button className="booking-form-submit" type="submit">
          <span>Send enquiry on WhatsApp</span>

          <span className="booking-submit-icon">
            <Send size={17} />
          </span>
        </button>

        <p className="form-hint">
          Your enquiry will open directly in WhatsApp with your
          details pre-filled. You can review it before sending.
        </p>
      </div>
    </form>
  );
}
