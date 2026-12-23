"use client";

import React, { useState } from "react";
import { Trophy, Award, TrendingUp } from "lucide-react";
import { RESULTS_DATA } from "@/data/siteData";
import { Reveal } from "./Reveal";
import styles from "./Results.module.css";

const FILTERS = ["All", "Class 10", "Class 12 Science", "Class 12 Commerce"] as const;
type FilterType = (typeof FILTERS)[number];

export function Results() {
  const [filter, setFilter] = useState<FilterType>("All");

  const filteredToppers =
    filter === "All"
      ? RESULTS_DATA.toppers
      : RESULTS_DATA.toppers.filter((t) => t.stream === filter);

  return (
    <section id="results" className="section section-navy">
      <div className="container">
        <Reveal className="section-header section-header-center">
          <span className="eyebrow eyebrow-on-dark">
            <span className="eyebrow-dot" aria-hidden="true" />
            {RESULTS_DATA.eyebrow}
          </span>
          <h2 className="section-title">{RESULTS_DATA.title}</h2>
          <p className="section-subtitle">{RESULTS_DATA.description}</p>
        </Reveal>

        {/* Success Stats */}
        <Reveal>
          <div className={styles.statsGrid}>
            {RESULTS_DATA.stats.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statLabel}>{stat.label}</p>
                {stat.detail && (
                  <p className={styles.statDetail}>{stat.detail}</p>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Board Toppers Filter + Grid */}
        <div className={styles.toppersHeader}>
          <div>
            <h3 className={styles.subTitle}>Board Examination Toppers</h3>
            <p className={styles.subText}>
              Sample representative results — easily replaceable with your
              institute&apos;s verified achievers.
            </p>
          </div>
          <div
            className={styles.filterGroup}
            role="tablist"
            aria-label="Filter board results by stream"
          >
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                className={`${styles.filterBtn} ${
                  filter === item ? styles.filterBtnActive : ""
                }`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.toppersGrid}>
          {filteredToppers.map((student) => (
            <article key={student.id} className={styles.topperCard}>
              <div className={styles.topperTop}>
                <div className={styles.trophyIcon}>
                  <Trophy size={19} aria-hidden="true" />
                </div>
                <span className={styles.yearBadge}>{student.year}</span>
              </div>

              <p className={styles.score}>{student.score}</p>
              <h4 className={styles.studentName}>{student.name}</h4>
              <p className={styles.exam}>{student.exam}</p>
              <p className={styles.highlight}>{student.highlight}</p>
            </article>
          ))}
        </div>

        {/* Highlights / Achievements */}
        <Reveal delayMs={60}>
          <div className={styles.achieveGrid}>
            {RESULTS_DATA.achievements.map((item, idx) => (
              <div key={item.id} className={styles.achieveCard}>
                <div className={styles.achieveIcon}>
                  {idx === 1 ? (
                    <TrendingUp size={20} aria-hidden="true" />
                  ) : (
                    <Award size={20} aria-hidden="true" />
                  )}
                </div>
                <div>
                  <div className={styles.achieveMeta}>
                    <span className={styles.achieveMetric}>{item.metric}</span>
                    <span className={styles.achieveYear}>{item.year}</span>
                  </div>
                  <h4 className={styles.achieveTitle}>{item.title}</h4>
                  <p className={styles.achieveDesc}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
