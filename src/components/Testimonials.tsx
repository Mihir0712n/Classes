import React from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteData";
import { Reveal } from "./Reveal";
import styles from "./Testimonials.module.css";

export function Testimonials() {
  return (
    <section id="testimonials" className="section section-surface">
      <div className="container">
        <Reveal className="section-header section-header-center">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Testimonials
          </span>
          <h2 className="section-title">Trusted by Students &amp; Parents</h2>
          <p className="section-subtitle">
            Real feedback from families who experienced structured teaching,
            timely updates, and calm board preparation.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className={styles.card}>
                <div className={styles.topRow}>
                  <div
                    className={styles.stars}
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill="#F5A623"
                        color="#F5A623"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span
                    className={`${styles.typeBadge} ${
                      item.type === "Parent" ? styles.typeParent : ""
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                <Quote size={26} className={styles.quoteIcon} aria-hidden="true" />
                <p className={styles.quote}>&ldquo;{item.quote}&rdquo;</p>

                <div className={styles.author}>
                  <div className={styles.avatar} aria-hidden="true">
                    {item.name
                      .replace(/^(Mr\.|Mrs\.|Dr\.|Ms\.)\s*/i, "")
                      .charAt(0)}
                  </div>
                  <div>
                    <h3 className={styles.name}>{item.name}</h3>
                    <p className={styles.role}>{item.role}</p>
                    <p className={styles.context}>{item.context}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
