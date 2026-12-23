"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { COURSES, INSTITUTE } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import styles from "./Contact.module.css";

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState(COURSES[0].title);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const body = [
      `Hello ${INSTITUTE.name},`,
      `Name: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : "",
      `Course Interested: ${course}`,
      message.trim() ? `Message: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const generatedUrl = buildWhatsAppUrl(body);
    setWaUrl(generatedUrl);

    if (INSTITUTE.externalFormEndpoint) {
      setSubmitting(true);
      try {
        await fetch(INSTITUTE.externalFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: trimmedName,
            phone: phone.trim(),
            email: email.trim(),
            course,
            message: message.trim(),
          }),
        });
      } catch {
        // Fallback to WhatsApp link seamlessly
      } finally {
        setSubmitting(false);
      }
    }

    setSubmitted(true);
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section-header section-header-center">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Contact &amp; Admissions
          </span>
          <h2 className="section-title">Visit Us or Book a Free Demo Class</h2>
          <p className="section-subtitle">
            Have questions about batch timings, syllabus coverage, or fee plans?
            Reach our admissions desk directly by phone, email, or WhatsApp.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {/* Contact Details + Map */}
          <Reveal className={styles.infoCol}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Institute Contact Details</h3>

              <div className={styles.infoList}>
                <a href={INSTITUTE.phoneHref} className={styles.infoItem}>
                  <span className={styles.iconCircle}>
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.infoLabel}>Call Us</span>
                    <span className={styles.infoValue}>{INSTITUTE.phone}</span>
                  </span>
                </a>

                <a
                  href={`mailto:${INSTITUTE.email}`}
                  className={styles.infoItem}
                >
                  <span className={styles.iconCircle}>
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.infoLabel}>Email Address</span>
                    <span className={styles.infoValue}>{INSTITUTE.email}</span>
                  </span>
                </a>

                <div className={styles.infoItem}>
                  <span className={styles.iconCircle}>
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.infoLabel}>Institute Address</span>
                    <span className={styles.infoValue}>
                      {INSTITUTE.addressLine1}
                    </span>
                    <span className={styles.infoSub}>
                      {INSTITUTE.addressLine2}
                    </span>
                  </span>
                </div>

                <div className={styles.infoItem}>
                  <span className={styles.iconCircle}>
                    <Clock size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.infoLabel}>Office Hours</span>
                    <span className={styles.infoValue}>{INSTITUTE.hours}</span>
                  </span>
                </div>
              </div>

              <div className={styles.quickActions}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={17} />
                  Chat on WhatsApp
                </a>
                <a
                  href={INSTITUTE.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Get Directions
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className={styles.mapCard}>
              <iframe
                title={`${INSTITUTE.name} Location Map`}
                src={INSTITUTE.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className={styles.mapFrame}
              />
            </div>
          </Reveal>

          {/* Enquiry Form */}
          <Reveal delayMs={80} className={styles.formCol}>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Send an Enquiry</h3>
              <p className={styles.formDesc}>
                Share your details below and we&apos;ll help you choose the right
                batch. Form submissions open a pre-filled WhatsApp message for
                instant confirmation.
              </p>

              {submitted ? (
                <div className={styles.successBox}>
                  <div className={styles.successIcon}>
                    <CheckCircle2 size={32} />
                  </div>
                  <h4>Thank you, {name.trim()}!</h4>
                  <p>
                    Your enquiry message is ready. Click below to send it to our
                    admissions desk on WhatsApp right away.
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-block"
                  >
                    <MessageCircle size={18} />
                    Send Enquiry via WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline btn-block"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setMessage("");
                    }}
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.field}>
                    <label htmlFor="contact-name">Student / Parent Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Enter full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.twoCol}>
                    <div className={styles.field}>
                      <label htmlFor="contact-phone">Phone Number *</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="e.g., 76220 76428"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="contact-email">Email (Optional)</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-course">Select Program</label>
                    <select
                      id="contact-course"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                    >
                      {COURSES.map((item) => (
                        <option key={item.slug} value={item.title}>
                          {item.title} — {item.badge}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-message">Message (Optional)</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Let us know your school board, preferred timing, or questions..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {error && (
                    <p className={styles.errorText} role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={submitting}
                  >
                    <Send size={17} />
                    {submitting ? "Sending..." : "Prepare Enquiry & Continue"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
