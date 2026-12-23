import React from "react";
import Image from "next/image";
import { GraduationCap, Briefcase } from "lucide-react";
import { FACULTY } from "@/data/siteData";
import { Reveal } from "./Reveal";
import styles from "./Faculty.module.css";

export function Faculty() {
  return (
    <section id="faculty" className="section section-surface">
      <div className="container">
        <Reveal className="section-header section-header-center">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Our Mentors
          </span>
          <h2 className="section-title">Experienced Faculty Dedicated to You</h2>
          <p className="section-subtitle">
            Learn directly from approachable full-time educators who combine deep
            subject mastery with calm, student-first mentoring. (Sample faculty data)
          </p>
        </Reveal>

        <div className={styles.grid}>
          {FACULTY.map((member, idx) => (
            <Reveal key={member.id} delayMs={idx * 70}>
              <article className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.subjects} faculty`}
                    width={420}
                    height={420}
                    className={styles.portrait}
                  />
                  <span className={styles.expBadge}>
                    <Briefcase size={12} aria-hidden="true" />
                    {member.experience}
                  </span>
                </div>

                <div className={styles.body}>
                  <p className={styles.subject}>{member.subjects}</p>
                  <h3 className={styles.name}>{member.name}</h3>
                  <p className={styles.role}>{member.role}</p>

                  <div className={styles.qualRow}>
                    <GraduationCap size={15} aria-hidden="true" />
                    <span>{member.qualification}</span>
                  </div>

                  <p className={styles.bio}>{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
