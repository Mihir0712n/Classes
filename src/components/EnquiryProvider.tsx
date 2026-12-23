"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { X, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { COURSES, INSTITUTE } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./EnquiryModal.module.css";

interface EnquiryContextValue {
  openEnquiry: (defaultCourse?: string) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue>({
  openEnquiry: () => {},
  closeEnquiry: () => {},
});

export function useEnquiry() {
  return useContext(EnquiryContext);
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0].title);
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [board, setBoard] = useState("CBSE");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  const openEnquiry = useCallback((defaultCourse?: string) => {
    if (defaultCourse) {
      setSelectedCourse(defaultCourse);
    }
    setError("");
    setSubmitted(false);
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiry();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, closeEnquiry]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const trimmedName = studentName.trim();
    const cleanedPhone = phone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter the student or parent name.");
      return;
    }
    if (cleanedPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const composedMessage = [
      `Hello ${INSTITUTE.name}, I would like to submit an Admission Enquiry.`,
      `Name: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      `Course: ${selectedCourse}`,
      `Board: ${board}`,
      message.trim() ? `Note: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = buildWhatsAppUrl(composedMessage);
    setLastWhatsappUrl(waUrl);

    if (INSTITUTE.externalFormEndpoint) {
      setSubmitting(true);
      try {
        await fetch(INSTITUTE.externalFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: trimmedName,
            phone: phone.trim(),
            course: selectedCourse,
            board,
            message: message.trim(),
          }),
        });
      } catch {
        // Gracefully continue to WhatsApp handoff if external endpoint fails
      } finally {
        setSubmitting(false);
      }
    }

    setSubmitted(true);
  }

  function resetAndClose() {
    setStudentName("");
    setPhone("");
    setMessage("");
    setError("");
    setSubmitted(false);
    closeEnquiry();
  }

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}
      {isOpen && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={closeEnquiry}
        >
          <div
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.header}>
              <div>
                <p className={styles.kicker}>Admissions 2026-27</p>
                <h2 id="enquiry-modal-title" className={styles.title}>
                  Admission Enquiry
                </h2>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={closeEnquiry}
                aria-label="Close admission enquiry dialog"
              >
                <X size={20} />
              </button>
            </div>

            {submitted ? (
              <div className={styles.successBox}>
                <div className={styles.successIcon}>
                  <CheckCircle2 size={32} />
                </div>
                <h3>Enquiry Prepared!</h3>
                <p>
                  Thank you, <strong>{studentName.trim()}</strong>. Send your
                  enquiry directly to our admissions counsellor on WhatsApp for
                  the fastest response on batch timings and demo classes.
                </p>
                <div className={styles.successActions}>
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-block"
                  >
                    <MessageCircle size={18} />
                    Continue on WhatsApp
                    <ArrowRight size={16} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline btn-block"
                    onClick={resetAndClose}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.field}>
                  <label htmlFor="modal-name">Student / Parent Name *</label>
                  <input
                    id="modal-name"
                    type="text"
                    placeholder="e.g., Aarav Kulkarni"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="modal-phone">Mobile Number *</label>
                    <input
                      id="modal-phone"
                      type="tel"
                      placeholder="e.g., 98204 51230"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="modal-board">School Board</label>
                    <select
                      id="modal-board"
                      value={board}
                      onChange={(e) => setBoard(e.target.value)}
                    >
                      <option value="CBSE">CBSE</option>
                      <option value="ICSE">ICSE</option>
                      <option value="State Board">State Board</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="modal-course">Interested Course</label>
                  <select
                    id="modal-course"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                  >
                    {COURSES.map((course) => (
                      <option key={course.slug} value={course.title}>
                        {course.title} ({course.badge})
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="modal-message">
                    Questions / Preferred Batch Time (Optional)
                  </label>
                  <textarea
                    id="modal-message"
                    rows={3}
                    placeholder="Share your child's current class or any subject focus areas..."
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
                  {submitting ? "Submitting..." : "Submit Admission Enquiry"}
                  <ArrowRight size={17} />
                </button>
                <p className={styles.note}>
                  Zero spam. Our academic counsellor typically replies within 2
                  working hours.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
