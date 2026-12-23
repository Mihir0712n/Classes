"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Compass,
  Atom,
  Calculator,
  Clock,
  Users,
  ArrowRight,
  Check,
} from "lucide-react";
import { COURSES, type CourseItem } from "@/data/siteData";
import { useEnquiry } from "./EnquiryProvider";
import { Reveal } from "./Reveal";
import styles from "./Courses.module.css";

function CourseIcon({ name }: { name: CourseItem["iconName"] }) {
  switch (name) {
    case "book":
      return <BookOpen size={22} />;
    case "compass":
      return <Compass size={22} />;
    case "atom":
      return <Atom size={22} />;
    case "calculator":
      return <Calculator size={22} />;
  }
}

export function Courses() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="courses" className="section">
      <div className="container">
        <Reveal className="section-header section-header-center">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Academic Programs
          </span>
          <h2 className="section-title">Structured Courses for Classes 6 to 12</h2>
          <p className="section-subtitle">
            Every program combines clear classroom teaching, printed notes, weekly
            tests, and attentive mentoring tailored to each stage of school life.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {COURSES.map((course, idx) => (
            <Reveal key={course.slug} delayMs={idx * 70}>
              <article className={styles.card}>
                <div className={styles.cardTop}>
                  <div className={styles.iconBox}>
                    <CourseIcon name={course.iconName} />
                  </div>
                  <div className={styles.metaBadges}>
                    <span className={styles.badge}>{course.badge}</span>
                    <span className={styles.grade}>{course.gradeRange}</span>
                  </div>
                </div>

                <h3 className={styles.title}>{course.title}</h3>
                <p className={styles.description}>{course.shortDescription}</p>

                <div className={styles.subjectSection}>
                  <p className={styles.subjectLabel}>Subjects Covered</p>
                  <ul className={styles.subjectList}>
                    {course.subjects.map((subject) => (
                      <li key={subject} className={styles.subjectPill}>
                        <Check size={13} aria-hidden="true" />
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.infoStrip}>
                  <span>
                    <Users size={15} aria-hidden="true" />
                    {course.batchSize}
                  </span>
                  <span>
                    <Clock size={15} aria-hidden="true" />
                    {course.schedule}
                  </span>
                </div>

                <div className={styles.cardFooter}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => openEnquiry(course.title)}
                  >
                    Enquire Now
                    <ArrowRight size={15} />
                  </button>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="btn btn-outline btn-sm"
                  >
                    View Syllabus
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
