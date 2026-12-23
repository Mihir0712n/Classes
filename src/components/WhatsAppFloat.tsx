import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./WhatsAppFloat.module.css";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.fab}
      aria-label="Chat with Admissions on WhatsApp"
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
