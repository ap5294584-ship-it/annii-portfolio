"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { getGsap } from "@/lib/motion/gsap";
import { MOTION_EASE, prefersReducedMotion } from "@/lib/motion/config";
import { useSmoothScroll } from "@/lib/motion/SmoothScrollProvider";
import { RoboticTechCore } from "@/components/ui/RoboticTechCore";
import { MagneticLink } from "@/components/ui/MagneticLink";
import styles from "./HeroSection.module.css";

/**
 * Full-viewport-height dark tech hero section with:
 * - Bold two-line headline ("Portfolio of Annii" / "Engineering Future Tech"
 *   with "Future" highlighted in vibrant red)
 * - Vibrant red "Explore My Work" CTA scrolling smoothly to #projects
 * - Large pure-CSS 3D floating robotic tech core visual
 * - Pulsing scroll indicator centered at the bottom edge
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.from(headlineRef.current.querySelectorAll(`.${styles.headlineLine}`), {
          y: 26,
          duration: 0.8,
          stagger: 0.09,
          ease: MOTION_EASE.gsapPrecision,
          clearProps: "transform",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={styles.hero}
      aria-label="Introduction"
    >
      {/* Subtle dark-tech ambient grid & red radial depth */}
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.techGrid} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copyCol}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span className="mono-label">
              {PROFILE.fullName} · {PROFILE.shortRole}
            </span>
          </div>

          <h1 ref={headlineRef} className={styles.headline}>
            <span className={styles.lineMask}>
              <span className={styles.headlineLine}>
                Portfolio of Annii
              </span>
            </span>
            <span className={styles.lineMask}>
              <span className={styles.headlineLine}>
                Engineering{" "}
                <span className={styles.futureAccent}>Future</span> Tech
              </span>
            </span>
          </h1>

          <p className={styles.statement}>
            {PROFILE.education.institution} ({PROFILE.education.university.match(/\(([^)]+)\)/)?.[1] ?? "AKTU"}).{" "}
            <span className={styles.statementMuted}>
              {PROFILE.headlineTagline}
            </span>
          </p>

          <div className={styles.actions}>
            <MagneticLink>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#projects");
                }}
                className={styles.primaryBtn}
                data-cursor="EXPLORE"
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={17} strokeWidth={2} />
              </a>
            </MagneticLink>
          </div>
        </div>

        <div className={styles.coreCol}>
          <RoboticTechCore />
        </div>
      </div>

      {/* Centered pulsing scroll indicator */}
      <button
        type="button"
        className={styles.scrollIndicator}
        onClick={() => scrollTo("#about")}
        aria-label="Scroll down to About section"
        data-cursor="SCROLL"
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollPill} aria-hidden="true">
          <span className={styles.scrollPulseDot} />
        </span>
      </button>
    </section>
  );
}
