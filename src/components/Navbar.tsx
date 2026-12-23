"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { INSTITUTE, NAV_LINKS } from "@/data/siteData";
import { Logo } from "./Logo";
import { useEnquiry } from "./EnquiryProvider";
import styles from "./Navbar.module.css";

export function Navbar() {
  const { openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("/#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const sections = NAV_LINKS.map((link) => {
        const id = link.href.replace("/#", "");
        return document.getElementById(id);
      }).filter((el): el is HTMLElement => Boolean(el));

      const scrollPos = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveHref(`/#${sections[i].id}`);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
    >
      <div className={`container ${styles.inner}`}>
        <Link
          href="/#home"
          className={styles.brand}
          aria-label={`${INSTITUTE.name} Home`}
          onClick={() => setMobileOpen(false)}
        >
          <Logo variant="dark" />
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${
                activeHref === link.href ? styles.navLinkActive : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={`btn btn-primary btn-sm ${styles.ctaBtn}`}
            onClick={() => openEnquiry()}
          >
            Admission Enquiry
          </button>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`${styles.mobileOverlay} ${
          mobileOpen ? styles.mobileOverlayOpen : ""
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />
      <aside
        id="mobile-nav-drawer"
        className={`${styles.mobileDrawer} ${
          mobileOpen ? styles.mobileDrawerOpen : ""
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className={styles.mobileHeader}>
          <Logo variant="dark" compact />
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen(false)}
            aria-label="Close mobile menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className={styles.mobileLinks}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.mobileLink} ${
                activeHref === link.href ? styles.mobileLinkActive : ""
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.mobileFooter}>
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => {
              setMobileOpen(false);
              openEnquiry();
            }}
          >
            Admission Enquiry
          </button>
          <a
            href={INSTITUTE.phoneHref}
            className={`btn btn-outline btn-block ${styles.phoneLink}`}
          >
            <Phone size={16} />
            {INSTITUTE.phone}
          </a>
        </div>
      </aside>
    </header>
  );
}
