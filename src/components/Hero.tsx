import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, ShieldCheck, PhoneCall } from "lucide-react";
import { HERO_DATA } from "@/data/siteData";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {HERO_DATA.eyebrow}
          </span>

          <h1 className={styles.headline}>{HERO_DATA.headline}</h1>

          <p className={styles.description}>{HERO_DATA.description}</p>

          <div className={styles.ctaGroup}>
            <Link href="/#courses" className="btn btn-primary">
              {HERO_DATA.primaryCta}
              <ArrowRight size={18} />
            </Link>
            <Link href="/#contact" className="btn btn-outline">
              <PhoneCall size={17} />
              {HERO_DATA.secondaryCta}
            </Link>
          </div>

          <div className={styles.trustRow}>
            <span className={styles.trustItem}>
              <ShieldCheck size={17} className={styles.trustIcon} />
              Small Batches (Max 22 Students)
            </span>
            <span className={styles.trustItem}>
              <Award size={17} className={styles.trustIcon} />
              Weekly Tests &amp; Parent Updates
            </span>
          </div>
        </div>

        <div className={styles.mediaCol}>
          <div className={styles.imageFrame}>
            <div className={styles.accentBack} aria-hidden="true" />
            <Image
              src={HERO_DATA.image}
              alt={HERO_DATA.imageAlt}
              width={800}
              height={600}
              priority
              className={styles.heroImage}
            />
            <div className={styles.floatingCard}>
              <div className={styles.floatingIcon}>
                <Award size={20} />
              </div>
              <div>
                <p className={styles.floatingTitle}>
                  {HERO_DATA.floatingBadgeTitle}
                </p>
                <p className={styles.floatingSub}>
                  {HERO_DATA.floatingBadgeSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className={`container ${styles.statsWrap}`}>
        <div className={styles.statsBar}>
          {HERO_DATA.stats.map((stat) => (
            <div key={stat.label} className={styles.statCell}>
              <p className={styles.statValue}>{stat.value}</p>
              <p className={styles.statLabel}>{stat.label}</p>
              {stat.detail && <p className={styles.statDetail}>{stat.detail}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
