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
 * Five-slide interactive scroll showcase (`500svh`):
 * 01 Jarvis AI Voice Assistant
 * 02 REUNITE (real GitHub description + direct repo link)
 * 03 3D Game (Unity / C# / HLSL / ShaderLab — direct repo link)
 * 04 Repository Visualizer (Python / Gradio / Gemma 4 — direct repo link)
 * 05 Cloud & Data Learning Labs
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
    linkLabel: "View on GitHub",
    note: "Conceptual 3D visual — prototype / ongoing learning project.",
  },
  {
    index: "02",
    id: "reunite",
    title: "REUNITE",
    conceptTag: "Lost & Found Community Platform",
    status: "Academic Mini-Project",
    bgClass: styles.bgBrushedSilver,
    visualId: "reunite-dual",
    description:
      "A Lost and Found community platform letting users report lost or found items, browse and search listings by keyword, filter by category and status, and manage entries.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Group Project"],
    link: "https://github.com/ap5294584-ship-it/Reunite",
    linkLabel: "View on GitHub",
    note: "GitHub repository created — source files awaiting push.",
  },
  {
    index: "03",
    id: "3d-game",
    title: "3D Game",
    conceptTag: "Unity 3D & Gameplay Systems",
    status: "GitHub Repository",
    bgClass: styles.bgCrimsonBlack,
    visualId: "game-engine",
    description:
      "Unity 3D game project featuring C# third-person and player movement scripts, camera follow, collectible pickups, respawn logic, motion audio, and TextMesh Pro shaders.",
    technologies: ["Unity", "C#", "HLSL", "ShaderLab"],
    link: "https://github.com/ap5294584-ship-it/3d-game",
    linkLabel: "View on GitHub",
    note: "Source code published on GitHub under ap5294584-ship-it/3d-game.",
  },
  {
    index: "04",
    id: "repo-visualizer",
    title: "Repository Visualizer",
    conceptTag: "AI Repo Analyzer & Flow Graphs",
    status: "GitHub Repository",
    bgClass: styles.bgGraphiteRed,
    visualId: "repo-graph",
    description:
      "Python and Gradio tool powered by Gemma 4 (Google GenAI SDK) that fetches any public GitHub README, breaks down its stack and modules, and generates a Mermaid.js execution flow graph.",
    technologies: ["Python", "Gradio", "Google GenAI", "Gemma 4", "Mermaid.js"],
    link: "https://github.com/ap5294584-ship-it/Repository-Visulizer",
    linkLabel: "View on GitHub",
    note: "Source code published on GitHub under ap5294584-ship-it/Repository-Visulizer.",
  },
  {
    index: "05",
    id: "cloud-labs",
    title: "Cloud & Data Learning Labs",
    conceptTag: "Controller & Cloud Exploration",
    status: "Ongoing Lab Practice",
    bgClass: styles.bgGunmetalSlate,
    visualId: "cloud-tower",
    description:
      "Structured self-directed exploration across Google Cloud Platform learning labs, BigQuery SQL queries, and cloud data analytics fundamentals alongside CSE coursework.",
    technologies: ["Google Cloud Platform", "BigQuery", "SQL Queries", "Cloud Data Analytics"],
    note: "Conceptual 3D visual — ongoing cloud & data lab exploration.",
  },
];

const SLIDE_COUNT = SHOWCASE_SLIDES.length;
const TOTAL_LABEL = String(SLIDE_COUNT).padStart(2, "0");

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

      // Continuous red horizontal progress bar driven via CSS var (zero re-render)
      stage.style.setProperty("--proj-progress", progress.toFixed(4));

      // Discrete slide index 0..(SLIDE_COUNT - 1) updating smoothly both directions
      const nextIndex =
        progress >= 0.999
          ? SLIDE_COUNT - 1
          : Math.min(SLIDE_COUNT - 1, Math.floor(progress * SLIDE_COUNT));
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
    const targetY = top + ((idx + 0.18) / SLIDE_COUNT) * span;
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
                {slide.link ? (
                  <a
                    href={slide.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.githubLink}
                  >
                    <span>{slide.linkLabel}</span>
                    <ArrowUpRight size={14} strokeWidth={1.8} />
                  </a>
                ) : null}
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
        {/* Five crossfading atmospheric background tone layers */}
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
                <span>/ {TOTAL_LABEL}</span>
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
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={`info-${slide.id}`}
                  className={`${styles.bottomInfoItem} ${
                    isActive ? styles.infoActive : ""
                  }`}
                  aria-hidden={!isActive}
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
                          tabIndex={isActive ? 0 : -1}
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
              );
            })}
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
