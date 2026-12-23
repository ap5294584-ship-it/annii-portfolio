"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/profile";
import { getGsap } from "@/lib/motion/gsap";
import { prefersReducedMotion } from "@/lib/motion/config";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { RevealBlock } from "@/components/ui/RevealBlock";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = imageWrapRef.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const img = el.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1.02,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const facts = [
    { label: "Full Name", value: PROFILE.fullName },
    { label: "Degree", value: PROFILE.education.degree },
    { label: "Department", value: PROFILE.education.department },
    { label: "Institution", value: PROFILE.education.institution },
    { label: "University", value: PROFILE.education.university },
    { label: "Academic Year", value: `${PROFILE.education.currentYear} (Ongoing)` },
    { label: "Location", value: PROFILE.location },
  ];

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span className="mono-label">01 / About</span>
          </div>
          <SplitHeadline id="about-heading" as="h2" mode="words" className={`display-title ${styles.heading}`}>
            Human curiosity meets disciplined engineering.
          </SplitHeadline>
        </div>

        <div className={styles.layout}>
          {/* Editorial cinematic portrait */}
          <RevealBlock className={styles.portraitColumn}>
            <figure className={styles.figure}>
              <div ref={imageWrapRef} className={styles.imageFrame}>
                <Image
                  src="/images/anurag-about.webp"
                  alt="Anurag Pandey looking upward in monochrome under dramatic overhead lighting"
                  width={960}
                  height={1200}
                  loading="lazy"
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 42vw, 480px"
                  className={styles.image}
                />
                <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
                <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
              </div>
              <figcaption className={styles.caption}>
                <span className="mono-label">Fig. 01 — Anurag Pandey</span>
                <span className="mono-label mono-accent">{PROFILE.coordinates}</span>
              </figcaption>
            </figure>
          </RevealBlock>

          {/* Editorial copy & identity ledger */}
          <div className={styles.contentColumn}>
            <RevealBlock className={styles.paragraphs} delay={0.08}>
              {PROFILE.introduction.map((para, idx) => (
                <p key={idx} className={idx === 0 ? styles.lead : styles.body}>
                  {para}
                </p>
              ))}
            </RevealBlock>

            <RevealBlock className={styles.objective} delay={0.14}>
              <span className="mono-label mono-accent">Career Direction</span>
              <p className={styles.objectiveText}>{PROFILE.careerObjective}</p>
            </RevealBlock>

            <RevealBlock delay={0.2}>
              <dl className={styles.ledger}>
                {facts.map((fact) => (
                  <div key={fact.label} className={styles.ledgerRow} data-scroll-enter="up">
                    <dt className="mono-label">{fact.label}</dt>
                    <dd className={styles.ledgerValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
