import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { COURSES, INSTITUTE, NAV_LINKS } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/#home" aria-label={`${INSTITUTE.name} Home`}>
              <Logo variant="light" />
            </Link>
            <p className={styles.aboutText}>
              Concept-focused tuition and coaching for Classes 6 to 12 in
              Science and Commerce. Small batches, dedicated mentors, and
              consistent board excellence since {INSTITUTE.foundedYear}.
            </p>
            <div className={styles.socialRow}>
              <a
                href={INSTITUTE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={styles.socialBtn}
              >
                <Instagram size={18} />
              </a>
              <a
                href={INSTITUTE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={styles.socialBtn}
              >
                <Facebook size={18} />
              </a>
              <a
                href={INSTITUTE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className={styles.socialBtn}
              >
                <Youtube size={18} />
              </a>
              <a
                href={INSTITUTE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={styles.socialBtn}
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <ul className={styles.linkList}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className={styles.colTitle}>Courses</h3>
            <ul className={styles.linkList}>
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className={styles.link}
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={styles.colTitle}>Contact Us</h3>
            <ul className={styles.contactList}>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={INSTITUTE.phoneHref}>{INSTITUTE.phone}</a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${INSTITUTE.email}`}>{INSTITUTE.email}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>
                  {INSTITUTE.addressLine1}, {INSTITUTE.addressLine2}
                </span>
              </li>
              <li>
                <MessageCircle size={16} aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Admissions Desk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>
            © {currentYear} {INSTITUTE.name}. All rights reserved.
          </p>
          <p className={styles.bottomNote}>
            Committed to Academic Clarity, Integrity &amp; Student Growth.
          </p>
        </div>
      </div>
    </footer>
  );
}
