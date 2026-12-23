"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import { prefersReducedMotion } from "@/lib/motion/config";
import styles from "./StoryProofSection.module.css";

interface ProofCounter {
  readonly id: string;
  readonly target: number;
  readonly suffix: string;
  readonly label: string;
}

const STORY_LINES = [
  { text: "Code with precision.", accent: false },
  { text: "Build with curiosity.", accent: true },
  { text: "Design for the future.", accent: false },
] as const;

const PROOF_COUNTERS: readonly ProofCounter[] = [
  {
    id: "projects",
    target: 15,
    suffix: "+",
    label: "Tech Projects",
  },
  {
    id: "years",
    target: 3,
    suffix: "+",
    label: "Years Coding",
  },
  {
    id: "focus",
    target: 100,
    suffix: "%",
    label: "Robotics & AI Focus",
  },
];

function AnimatedStat({
  counter,
  active,
  delayMs,
}: {
  counter: ProofCounter;
  active: boolean;
  delayMs: number;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion()) {
      setValue(counter.target);
      return;
    }

    let rafId = 0;
    const duration = 1300;

    const startTimer = window.setTimeout(() => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * counter.target);
        setValue(current);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setValue(counter.target);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, counter.target, delayMs]);

  return (
    <article
      className={`${styles.statCard} ${active ? styles.statActive : ""}`}
      style={{ ["--stat-delay" as string]: `${delayMs}ms` }}
    >
      <div className={styles.statValueWrap}>
        <span className={styles.statNumber}>
          {value}
          <span className={styles.statSuffix}>{counter.suffix}</span>
        </span>
        <span
          className={`${styles.accentUnderline} ${active ? styles.underlineActive : ""}`}
          aria-hidden="true"
        />
      </div>
      <h3 className={styles.statLabel}>{counter.label}</h3>
    </article>
  );
}

/**
 * Connected Personal Story & Stat Counters section:
 * - Personal Story: 3 large masked lines revealing one line at a time on scroll
 *   alongside a pure-CSS floating 3D metallic-silver & red gyro tech visual
 * - Stat Counters: 15+ Tech Projects, 3+ Years Coding, 100% Robotics & AI Focus
 *   counting up from zero with a thin red underline on viewport entry
 */
export function StoryProofSection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const proofRef = useRef<HTMLDivElement>(null);
  const [revealedLines, setRevealedLines] = useState(0);
  const [proofActive, setProofActive] = useState(false);

  // Sequential line-by-line mask reveal driven by IntersectionObserver
  useEffect(() => {
    const el = storyRef.current;
    if (!el) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setRevealedLines(STORY_LINES.length);
      return;
    }

    const lineNodes = Array.from(
      el.querySelectorAll<HTMLElement>("[data-story-line]")
    );

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number((entry.target as HTMLElement).dataset.storyLine ?? 0);
          setRevealedLines((prev) => Math.max(prev, idx + 1));
          obs.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -14% 0px",
        threshold: 0.25,
      }
    );

    lineNodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  // Trigger count-up counters when the Proof strip enters the viewport
  useEffect(() => {
    const el = proofRef.current;
    if (!el) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setProofActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0]?.isIntersecting) return;
        setProofActive(true);
        obs.disconnect();
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.2,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      className={styles.section}
      aria-labelledby="story-heading"
    >
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Part 1 — Personal Story + Floating 3D Tech Visual */}
        <div ref={storyRef} className={styles.storyGrid}>
          <div className={styles.storyBlock}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" aria-hidden="true" />
              <span className="mono-label">
                Personal Story · {PROFILE.fullName}
              </span>
            </div>

            <h2 id="story-heading" className={styles.storyLines}>
              {STORY_LINES.map((line, idx) => {
                const isVisible = revealedLines > idx;
                return (
                  <span
                    key={line.text}
                    data-story-line={idx}
                    className={styles.lineMask}
                  >
                    <span
                      className={`${styles.lineText} ${
                        line.accent ? styles.lineAccent : ""
                      } ${isVisible ? styles.lineVisible : ""}`}
                      style={{ transitionDelay: `${idx * 170}ms` }}
                    >
                      {line.text}
                    </span>
                  </span>
                );
              })}
            </h2>
          </div>

          {/* Floating pure-CSS 3D gyroscopic tech visual */}
          <div className={styles.visualCol} aria-hidden="true">
            <div className={styles.gyroStage}>
              <div className={styles.gyroHalo} />
              <div className={styles.gyroBob}>
                <div className={`${styles.gyroRing} ${styles.gyroRing1}`} />
                <div className={`${styles.gyroRing} ${styles.gyroRing2}`} />
                <div className={`${styles.gyroRing} ${styles.gyroRing3}`} />
                <div className={styles.gyroDiamond}>
                  <span className={styles.gyroDiamondCore} />
                </div>
                <span className={`${styles.gyroPip} ${styles.pipA}`} />
                <span className={`${styles.gyroPip} ${styles.pipB}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Connector hairline */}
        <div className={styles.connector} aria-hidden="true">
          <span className={styles.connectorLine} />
          <span className="mono-label">Key Metrics</span>
          <span className={styles.connectorLine} />
        </div>

        {/* Part 2 — Three large animated counters with thin red underlines */}
        <div
          ref={proofRef}
          className={styles.proofBlock}
          aria-label="Achievement Counters"
        >
          <div className={styles.statsGrid}>
            {PROOF_COUNTERS.map((counter, idx) => (
              <AnimatedStat
                key={counter.id}
                counter={counter}
                active={proofActive}
                delayMs={idx * 140}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
