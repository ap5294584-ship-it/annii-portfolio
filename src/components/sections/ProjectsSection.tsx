"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  ProjectShowcaseVisual,
  type ShowcaseVisualId,
} from "@/components/ui/ProjectShowcaseVisuals";
import { useSmoothScroll } from "@/lib/motion/SmoothScrollProvider";
import { prefersReducedMotion } from "@/lib/motion/config";
import styles from "./ProjectsSection.module.css";

interface ShowcaseSlide {
  readonly index: string;
  readonly id: string;
  readonly title: string;
  readonly conceptTag: string;
  readonly status: string;
  readonly bgClass: string;
  readonly visualId: ShowcaseVisualId;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly link?: string;
  readonly linkLabel?: string;
  readonly note: string;
}

/**
 * Four-slide interactive showcase anchored strictly in Anurag Pandey's real
 * verified profile, paired with the four requested atmospheric background tones
 * (Obsidian Black, Dark Brushed Silver, Deep Crimson-Black, Dark Gunmetal Slate).
 */
const SHOWCASE_SLIDES: readonly ShowcaseSlide[] = [
  {
    index: "01",
    id: "jarvis",
    title: "Jarvis AI Voice Assistant",
    conceptTag: "Autonomous Bot Core Concept",
    status: "Prototype / Learning Project",
    bgClass: styles.bgObsidian,
    visualId: "jarvis-core",
    description:
      "Personal Python-based voice assistant prototype exploring speech recognition, voice interaction, and AI integration while strengthening core Python problem-solving.",
    technologies: ["Python", "Speech Processing", "Voice Interaction", "AI Integration"],
    link: "https://github.com/ap5294584-ship-it",
    linkLabel: "GitHub Profile",
    note: "Conceptual 3D visual — prototype / ongoing learning project.",
  },
  {
    index: "02",
    id: "reunite",
    title: "REUNITE",
    conceptTag: "Collaborative Student Build",
    status: "Academic Mini-Project",
    bgClass: styles.bgBrushedSilver,
    visualId: "reunite-dual",
    description:
      "College mini-project developed collaboratively within a B.Tech CSE (Core) student team—representing teamwork, practical development workflow, and technical presentation.",
    technologies: ["Student Group Project", "Teamwork", "Implementation", "Presentation"],
    note: "Conceptual 3D visual — no project documentation or screenshots supplied.",
  },
  {
    index: "03",
    id: "web-projects",
    title: "Personal Web Development Projects",
    conceptTag: "Cyber-UI & Motion Experiments",
    status: "Ongoing Learning Experiments",
    bgClass: styles.bgCrimsonBlack,
    visualId: "web-matrix",
    description:
      "Hands-on frontend builds focused on responsive layouts, semantic HTML, modern CSS styling and animations, interactive JavaScript behavior, and Netlify deployment.",
    technologies: ["HTML", "CSS", "JavaScript", "Git & GitHub", "Netlify"],
    link: "https://github.com/ap5294584-ship-it",
    linkLabel: "GitHub Profile",
    note: "Conceptual 3D visual representing ongoing frontend experiments.",
  },
  {
    index: "04",
    id: "cloud-labs",
    title: "Cloud & Data Learning Labs",
    conceptTag: "Controller & Cloud Exploration",
    status: "Ongoing Lab Practice",
    bgClass: styles.bgGunmetalSlate,
    visualId: "cloud-tower",
    description:
      "Structured self-directed exploration across Google Cloud Platform learning labs, BigQuery SQL queries, and cloud data analytics fundamentals alongside CSE coursework.",
    technologies: ["Google Cloud Platform", "BigQuery", "SQL Queries", "Cloud Data Analytics"],
    note: "Conceptual 3D visual — lab exploration, not a commercial IoT controller.",
  },
];

export function ProjectsSection() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (reduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      const progress = Math.max(0, Math.min(1, raw));

      // Update continuous red horizontal progress bar directly via CSS var (zero re-render)
      stage.style.setProperty("--proj-progress", progress.toFixed(4));

      // Discrete slide index 0..3 updating cleanly in both scroll directions
      const nextIndex =
        progress >= 0.999 ? 3 : Math.min(3, Math.floor(progress * 4));
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reduced]);

  const jumpToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const span = Math.max(0, track.offsetHeight - window.innerHeight);
    // Target mid-slice cleanly so it always lands unambiguously on slide idx
    const targetY = top + ((idx + 0.18) / 4) * span;
    scrollTo(targetY, { offset: 0 });
  };

  if (reduced) {
    return (
      <section id="projects" className={styles.reducedList} aria-label="Projects">
        {SHOWCASE_SLIDES.map((slide) => (
          <article key={slide.id} className={`${styles.reducedCard} ${slide.bgClass}`}>
            <div className={`container ${styles.reducedInner}`}>
              <div className={styles.reducedCopy}>
                <span className="mono-label mono-accent">
                  {slide.index} / {slide.conceptTag}
                </span>
                <h2 className={`display-title ${styles.slideTitle}`}>{slide.title}</h2>
                <p className={styles.description}>{slide.description}</p>
                <ul className={styles.techRow}>
                  {slide.technologies.map((t) => (
                    <li key={t} className={styles.techTag}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.reducedVisual}>
                <ProjectShowcaseVisual id={slide.visualId} />
              </div>
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={trackRef}
      className={styles.track}
      aria-label="Featured Projects Scroll Showcase"
    >
      <div ref={stageRef} className={styles.stickyStage}>
        {/* Four crossfading atmospheric background tone layers */}
        {SHOWCASE_SLIDES.map((slide, idx) => (
          <div
            key={`bg-${slide.id}`}
            className={`${styles.bgLayer} ${slide.bgClass} ${
              idx === activeIndex ? styles.bgActive : ""
            }`}
            aria-hidden="true"
          />
        ))}

        <div className={`container ${styles.stageContent}`}>
          {/* Top bar: Project title in upper-left corner + step selector in upper-right */}
          <div className={styles.topBar}>
            <div className={styles.cornerTitleWrap}>
              {SHOWCASE_SLIDES.map((slide, idx) => (
                <div
                  key={`title-${slide.id}`}
                  className={`${styles.cornerTitleItem} ${
                    idx === activeIndex ? styles.itemActive : ""
                  }`}
                  aria-hidden={idx !== activeIndex}
                >
                  <div className={styles.eyebrowRow}>
                    <span className={styles.eyebrowDot} aria-hidden="true" />
                    <span className="mono-label">
                      Project {slide.index} · {slide.conceptTag}
                    </span>
                  </div>
                  <h2 className={`display-title ${styles.slideTitle}`}>
                    {slide.title}
                  </h2>
                </div>
              ))}
            </div>

            <div className={styles.stepControls} role="tablist" aria-label="Jump to project slide">
              <span className={styles.counterLabel}>
                <strong>{SHOWCASE_SLIDES[activeIndex].index}</strong>
                <span>/ 04</span>
              </span>
              <div className={styles.stepPills}>
                {SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={`step-${slide.id}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View project ${slide.index}: ${slide.title}`}
                    onClick={() => jumpToSlide(idx)}
                    className={`${styles.stepPill} ${
                      idx === activeIndex ? styles.stepPillActive : ""
                    }`}
                  >
                    {slide.index}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Central 3D tech/robot visual stage */}
          <div className={styles.centerStage}>
            {SHOWCASE_SLIDES.map((slide, idx) => (
              <div
                key={`vis-${slide.id}`}
                className={`${styles.visualSlot} ${
                  idx === activeIndex
                    ? styles.visualActive
                    : idx < activeIndex
                    ? styles.visualPast
                    : styles.visualFuture
                }`}
                aria-hidden="true"
              >
                <ProjectShowcaseVisual id={slide.visualId} />
              </div>
            ))}
          </div>

          {/* Lower editorial metadata strip */}
          <div className={styles.bottomInfoWrap}>
            {SHOWCASE_SLIDES.map((slide, idx) => (
              <article
                key={`info-${slide.id}`}
                className={`${styles.bottomInfoItem} ${
                  idx === activeIndex ? styles.infoActive : ""
                }`}
                aria-hidden={idx !== activeIndex}
              >
                <div className={styles.infoLeft}>
                  <p className={styles.statusLine}>{slide.status}</p>
                  <p className={styles.description}>{slide.description}</p>
                </div>

                <div className={styles.infoRight}>
                  <ul className={styles.techRow}>
                    {slide.technologies.map((tech) => (
                      <li key={tech} className={styles.techTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.metaFooter}>
                    <span className={styles.note}>{slide.note}</span>
                    {slide.link ? (
                      <a
                        href={slide.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.githubLink}
                        data-cursor="OPEN"
                      >
                        <span>{slide.linkLabel}</span>
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Continuous horizontal vibrant red progress bar along the bottom edge */}
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressFill} />
        </div>
      </div>
    </section>
  );
}
