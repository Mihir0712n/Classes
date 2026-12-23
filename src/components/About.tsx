import React from "react";
import Image from "next/image";
import { Target, Eye, CheckCircle2 } from "lucide-react";
import { ABOUT_DATA } from "@/data/siteData";
import { Reveal } from "./Reveal";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className="section section-surface">
      <div className="container">
        {/* Top split: photo + introduction + mission/vision */}
        <div className={styles.topGrid}>
          <Reveal className={styles.imageCol}>
            <div className={styles.imageWrap}>
              <Image
                src={ABOUT_DATA.image}
                alt={ABOUT_DATA.imageAlt}
                width={760}
                height={570}
                className={styles.image}
              />
              <div className={styles.experienceBadge}>
                <span className={styles.badgeNum}>15+</span>
                <span className={styles.badgeText}>
                  Years of Academic Mentorship
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className={styles.textCol}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {ABOUT_DATA.eyebrow}
            </span>
            <h2 className="section-title">{ABOUT_DATA.title}</h2>
            <p className={styles.lead}>{ABOUT_DATA.intro}</p>
            <p className={styles.body}>{ABOUT_DATA.secondaryIntro}</p>

            <div className={styles.mvGrid}>
              <div className={styles.mvCard}>
                <div className={styles.mvIcon}>
                  <Target size={20} />
                </div>
                <h3>{ABOUT_DATA.mission.title}</h3>
                <p>{ABOUT_DATA.mission.text}</p>
              </div>
              <div className={styles.mvCard}>
                <div className={styles.mvIcon}>
                  <Eye size={20} />
                </div>
                <h3>{ABOUT_DATA.vision.title}</h3>
                <p>{ABOUT_DATA.vision.text}</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Teaching Approach */}
        <Reveal className={styles.subBlock}>
          <div className={styles.subHeader}>
            <h3>Our Teaching Approach</h3>
            <p>
              A disciplined four-step cycle that ensures every student understands,
              practices, and retains every chapter before exams.
            </p>
          </div>
          <div className={styles.approachGrid}>
            {ABOUT_DATA.approachSteps.map((step) => (
              <div key={step.number} className={styles.stepCard}>
                <span className={styles.stepNum}>{step.number}</span>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Why Choose Us */}
        <Reveal delayMs={60} className={styles.subBlock}>
          <div className={styles.subHeader}>
            <h3>Why Parents &amp; Students Choose Us</h3>
            <p>
              Thoughtful systems that remove guesswork and keep families informed
              throughout the academic year.
            </p>
          </div>
          <div className={styles.whyGrid}>
            {ABOUT_DATA.whyChooseUs.map((item) => (
              <div key={item.title} className={styles.whyCard}>
                <CheckCircle2 size={20} className={styles.whyIcon} />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
