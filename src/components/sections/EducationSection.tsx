import Image from "next/image";
import { PROFILE } from "@/data/profile";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { TelemetryIndex } from "@/components/ui/TelemetryIndex";
import styles from "./EducationSection.module.css";

/**
 * Server Component presenting Education (ongoing B.Tech CSE Core),
 * Coursework, Learning Journey, Technical Interests, and Working Approach
 * alongside Anurag's high-contrast monochrome leather-jacket editorial profile.
 */
export function EducationSection() {
  return (
    <section
      id="education"
      className={`section ${styles.section}`}
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span className="mono-label">Academic Journey</span>
          </div>
          <SplitHeadline
            id="education-heading"
            as="h2"
            mode="words"
            className={`display-title ${styles.heading}`}
          >
            Ongoing undergraduate foundations & technical exploration.
          </SplitHeadline>
        </div>

        {/* Academic degree spread */}
        <RevealBlock className={styles.degreeBlock}>
          <div className={styles.degreeMeta}>
            <span className="mono-label mono-accent">
              {PROFILE.education.currentYear} · {PROFILE.education.journeyLabel}
            </span>
            <TelemetryIndex variant="orbit" />
          </div>

          <div className={styles.degreeMain}>
            <h3 className={styles.degreeTitle}>
              {PROFILE.education.degree} in {PROFILE.education.department}
            </h3>
            <p className={styles.institution}>
              {PROFILE.education.institution} · {PROFILE.education.location}
            </p>
            <p className={styles.university}>
              Affiliated with {PROFILE.education.university}
            </p>

            <div className={styles.coursework}>
              <span className="mono-label">Academic Focus Areas</span>
              <ul className={styles.courseList}>
                {PROFILE.education.academicInterests.map((course) => (
                  <li key={course} className={styles.courseTag} data-scroll-enter="up">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealBlock>

        {/* Learning journey timeline */}
        <div className={styles.subBlock}>
          <div className={styles.subHeader}>
            <span className="mono-label">Learning Progression</span>
            <span className="mono-label">Academic + Self-Directed Practice</span>
          </div>
          <div className={styles.journeyGrid}>
            {PROFILE.learningJourney.map((stage, idx) => (
              <RevealBlock
                key={stage.step}
                className={styles.journeyItem}
                delay={idx * 0.05}
              >
                <span className={`mono-label ${styles.journeyStep}`}>
                  {stage.step}
                </span>
                <h3 className={styles.journeyTitle}>{stage.area}</h3>
                <p className={styles.journeyDesc}>{stage.description}</p>
              </RevealBlock>
            ))}
          </div>
        </div>

        {/* Technical interests + editorial portrait pairing */}
        <div className={styles.approachSplit}>
          <RevealBlock className={styles.approachContent}>
            <div className={styles.subHeader}>
              <span className="mono-label">Technical Interests</span>
              <span className="mono-label">Ongoing Exploration</span>
            </div>

            <div className={styles.interestsGrid}>
              {PROFILE.interests.map((interest) => (
                <div
                  key={interest.index}
                  className={styles.interestGroup}
                  data-scroll-enter="up"
                >
                  <div className={styles.interestTop}>
                    <span className="mono-label mono-accent">{interest.index}</span>
                    <h3 className={styles.interestTitle}>{interest.title}</h3>
                  </div>
                  <p className={styles.interestSummary}>
                    {interest.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>

            <div className={styles.approachListWrap}>
              <span className="mono-label">Working Approach</span>
              <ul className={styles.approachList}>
                {PROFILE.workingApproach.map((item) => (
                  <li key={item} className={styles.approachItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>

          <RevealBlock className={styles.editorialPortraitCol} delay={0.1}>
            <figure className={styles.profileFigure}>
              <div className={styles.profileFrame}>
                <Image
                  src="/images/anurag-profile.webp"
                  alt="Side profile portrait of Anurag Pandey in a black jacket at night, graded in high-contrast monochrome"
                  width={800}
                  height={1000}
                  loading="lazy"
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 38vw, 420px"
                  className={styles.profileImg}
                />
              </div>
              <figcaption className={styles.profileCaption}>
                <span className="mono-label">Fig. 02 — Side Profile</span>
                <span className="mono-label">Focus: {PROFILE.preferredName}</span>
              </figcaption>
            </figure>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
