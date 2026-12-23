"use client";

import { useEffect, useRef } from "react";
import { PROFILE } from "@/data/profile";
import { getGsap } from "@/lib/motion/gsap";
import { prefersReducedMotion } from "@/lib/motion/config";
import {
  ArchitectureVisual,
  TechBadge,
  WebEngineeringVisual,
} from "@/components/ui/SkillVisuals";
import styles from "./SkillsSection.module.css";

/**
 * Three full-screen Skill bands connected to the IntersectionObserver reveal
 * system (`data-scroll-enter`) plus lightweight GSAP ScrollTrigger parallax
 * depth on separate background/visual wrappers. Every detail reflects
 * Anurag Pandey's verified personal information document.
 */
export function SkillsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      wrapper.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const shift = Number(el.dataset.parallax ?? 36);
        const section = el.closest("section") ?? wrapper;

        gsap.fromTo(
          el,
          { y: -shift },
          {
            y: shift,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      });
    }, wrapper);

    return () => ctx.revert();
  }, []);

  const webSkills = PROFILE.skills.filter(
    (g) => g.id === "languages" || g.id === "web"
  );
  const toolSkills = PROFILE.skills.find((g) => g.id === "tools");
  const cloudSkills = PROFILE.skills.find((g) => g.id === "cloud");

  return (
    <div id="skills" ref={wrapperRef} className={styles.wrapper}>
      {/* ================================================================
          SKILL 01 — Software & Web Engineering
          Text Left · 3D Geometric Tech Visual Right · Slide in from Left
          ================================================================ */}
      <section
        className={`${styles.band} ${styles.bandOne}`}
        aria-labelledby="skill-band-1-heading"
      >
        <div
          className={styles.bgWatermark}
          data-parallax="-48"
          aria-hidden="true"
        >
          01
        </div>
        <div className={styles.ambientRedLeft} aria-hidden="true" />

        <div className={`container ${styles.splitGrid}`}>
          <div className={styles.copyCol} data-scroll-enter="left">
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" aria-hidden="true" />
              <span className="mono-label">Skill 01 / 03</span>
            </div>

            <h2 id="skill-band-1-heading" className={`display-title ${styles.title}`}>
              Software &amp; Web Engineering
            </h2>

            <p className={styles.lead}>
              Building practical frontend interfaces and core programming logic
              through consistent hands-on practice with Python, HTML, CSS, and
              JavaScript.
            </p>

            <div className={styles.groupStack}>
              {webSkills.map((group) => (
                <div key={group.id} className={styles.groupBlock}>
                  <span className="mono-label mono-accent">{group.title}</span>
                  <ul className={styles.skillList}>
                    {group.items.map((item) => (
                      <li key={`${group.id}-${item.name}`} className={styles.skillItem}>
                        <span className={styles.skillName}>{item.name}</span>
                        <span className={styles.skillDetail}>{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.visualCol}>
            <div data-parallax="42" className={styles.parallaxHost}>
              <WebEngineeringVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SKILL 02 — AI, Automation & Robotics
          Centered Full-Width · Silver & Red Tech Badge · Fade Up
          ================================================================ */}
      <section
        className={`${styles.band} ${styles.bandTwo}`}
        aria-labelledby="skill-band-2-heading"
      >
        <div
          className={styles.orbitalBg}
          data-parallax="-55"
          aria-hidden="true"
        />
        <div className={styles.ambientCenterRed} aria-hidden="true" />

        <div className={`container ${styles.centerCol}`} data-scroll-enter="up">
          <TechBadge label="Skill 02 / Exploration & Prototypes" />

          <h2 id="skill-band-2-heading" className={`display-title ${styles.centerTitle}`}>
            AI, Automation &amp; Robotics
          </h2>

          <p className={styles.centerLead}>
            An area of active curiosity and ongoing undergraduate learning. My
            current hands-on work focuses on Python libraries, speech-based AI
            prototyping, and automation experiments—rather than claiming
            production robotics systems.
          </p>

          <div className={styles.centerGrid}>
            <article className={styles.centerCard}>
              <span className="mono-label mono-accent">01 · Prototype</span>
              <h3 className={styles.cardTitle}>Jarvis AI Voice Assistant</h3>
              <p className={styles.cardText}>
                Personal Python learning prototype exploring speech recognition,
                voice interaction, and connecting AI-powered libraries.
              </p>
            </article>

            <article className={styles.centerCard}>
              <span className="mono-label mono-accent">02 · Python</span>
              <h3 className={styles.cardTitle}>Automation Experiments</h3>
              <p className={styles.cardText}>
                Exploring Python modules, scripting fundamentals, and practical
                assistant-style workflows while strengthening problem-solving.
              </p>
            </article>

            <article className={styles.centerCard}>
              <span className="mono-label mono-accent">03 · Curiosity</span>
              <h3 className={styles.cardTitle}>AI Integration &amp; Tools</h3>
              <p className={styles.cardText}>
                Experimenting with AI-powered applications and modern tools to
                understand how intelligent interfaces combine with software.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ================================================================
          SKILL 03 — System Architecture & UI Design
          3D Visual Left · Text Right · Scale Into View
          ================================================================ */}
      <section
        className={`${styles.band} ${styles.bandThree}`}
        aria-labelledby="skill-band-3-heading"
      >
        <div
          className={styles.bgWatermarkRight}
          data-parallax="48"
          aria-hidden="true"
        >
          03
        </div>
        <div className={styles.ambientRedRight} aria-hidden="true" />

        <div className={`container ${styles.splitGridReversed}`}>
          <div className={styles.visualCol}>
            <div data-parallax="-38" className={styles.parallaxHost}>
              <ArchitectureVisual />
            </div>
          </div>

          <div className={styles.copyCol} data-scroll-enter="scale">
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" aria-hidden="true" />
              <span className="mono-label">Skill 03 / 03</span>
            </div>

            <h2 id="skill-band-3-heading" className={`display-title ${styles.title}`}>
              System Architecture &amp; UI Design
            </h2>

            <p className={styles.lead}>
              Combining B.Tech CSE core fundamentals—computer organization,
              digital electronics, and algorithms—with responsive interface
              design, version control, deployment, and cloud data labs.
            </p>

            <div className={styles.groupStack}>
              {toolSkills ? (
                <div className={styles.groupBlock}>
                  <span className="mono-label mono-accent">
                    {toolSkills.title}
                  </span>
                  <div className={styles.tagGrid}>
                    {toolSkills.items.map((item) => (
                      <div key={item.name} className={styles.toolCell}>
                        <span className={styles.skillName}>{item.name}</span>
                        <span className={styles.skillDetail}>{item.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {cloudSkills ? (
                <div className={styles.groupBlock}>
                  <span className="mono-label mono-accent">
                    {cloudSkills.title} &amp; Academic Core
                  </span>
                  <div className={styles.chipRow}>
                    {cloudSkills.items.map((item) => (
                      <span key={item.name} className={styles.chip}>
                        {item.name}
                      </span>
                    ))}
                    <span className={styles.chip}>Responsive UI Design</span>
                    <span className={styles.chip}>CSS Animations</span>
                    <span className={styles.chip}>Computer Organization</span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
