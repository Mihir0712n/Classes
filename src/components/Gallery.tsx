"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/siteData";
import { Reveal } from "./Reveal";
import styles from "./Gallery.module.css";

const CATEGORIES = ["All", "Classrooms", "Activities", "Events"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function Gallery() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (!lightboxItem) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowRight") {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      }
      if (e.key === "ArrowLeft") {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(
            visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]
          );
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxItem, visibleItems]);

  function stepLightbox(delta: number) {
    if (!lightboxItem) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx < 0) return;
    setLightboxItem(
      visibleItems[(idx + delta + visibleItems.length) % visibleItems.length]
    );
  }

  return (
    <section id="gallery" className="section">
      <div className="container">
        <Reveal className={styles.headerRow}>
          <div className={styles.headerText}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Campus Life
            </span>
            <h2 className="section-title">Inside VidyaCrest Academy</h2>
            <p className="section-subtitle">
              A glimpse into our classrooms, practical workshops, study spaces,
              and student celebrations throughout the year.
            </p>
          </div>

          <div
            className={styles.filters}
            role="tablist"
            aria-label="Filter gallery photos"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`${styles.filterBtn} ${
                  category === cat ? styles.filterBtnActive : ""
                }`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className={styles.grid}>
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.tile}
              onClick={() => setLightboxItem(item)}
              aria-label={`Open photo: ${item.title}`}
            >
              <div className={styles.imgBox}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={640}
                  height={480}
                  className={styles.img}
                />
                <span className={styles.expandBadge} aria-hidden="true">
                  <Expand size={16} />
                </span>
              </div>
              <div className={styles.captionBox}>
                <span className={styles.catLabel}>{item.category}</span>
                <h3 className={styles.tileTitle}>{item.title}</h3>
                <p className={styles.tileDesc}>{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className={styles.lightboxInner}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lbClose}
              onClick={() => setLightboxItem(null)}
              aria-label="Close gallery preview"
            >
              <X size={22} />
            </button>

            <div className={styles.lbImageWrap}>
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                width={960}
                height={720}
                className={styles.lbImage}
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className={`${styles.lbNav} ${styles.lbPrev}`}
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.lbNav} ${styles.lbNext}`}
                    onClick={() => stepLightbox(1)}
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className={styles.lbMeta}>
              <span className={styles.lbCat}>{lightboxItem.category}</span>
              <h3>{lightboxItem.title}</h3>
              <p>{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
