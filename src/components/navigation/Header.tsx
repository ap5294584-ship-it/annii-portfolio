"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { useSmoothScroll } from "@/lib/motion/SmoothScrollProvider";
import {
  navMenuItemVariants,
  navMenuListVariants,
  navMenuOverlayVariants,
} from "@/lib/motion/variants";
import styles from "./Header.module.css";

/**
 * Sticky dark tech navigation bar featuring the custom geometric "Annii" logo
 * on the left, four smooth-scroll links (About, Skill, Project, Contact), and
 * a subtle frosted glass blur effect on scroll.
 */
export function Header() {
  const { scrollTo, activeSection, pause, resume } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      pause();
      document.body.style.overflow = "clip";
    } else {
      resume();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, pause, resume]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(`#${id}`);
  };

  // Keep Project active when viewing the Academic Journey section below it
  const normalizedActive =
    activeSection === "education" ? "projects" : activeSection;

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          {/* Custom "Annii" brand logo mark + bold modern sans wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className={styles.logo}
            data-cursor="TOP"
            aria-label={`${PROFILE.brandDisplay} — ${PROFILE.fullName} home`}
          >
            <svg
              className={styles.logoMark}
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="anniiMarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E8ECF0" />
                  <stop offset="52%" stopColor="#9CA3AB" />
                  <stop offset="100%" stopColor="#FF2A3C" />
                </linearGradient>
              </defs>
              <rect
                x="1.25"
                y="1.25"
                width="23.5"
                height="23.5"
                rx="6"
                stroke="url(#anniiMarkGrad)"
                strokeWidth="1.4"
                fill="rgba(255,255,255,0.025)"
              />
              <path
                d="M8 18L13 7.5L18 18"
                stroke="#E8ECF0"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="13" cy="15.8" r="1.6" fill="#FF2A3C" />
            </svg>
            <span className={styles.logoText}>
              {PROFILE.brandName}
              <span className={styles.logoDot} aria-hidden="true">
                .
              </span>
            </span>
          </a>

          {/* Four smooth scroll links: About, Skill, Project, Contact */}
          <nav className={styles.nav} aria-label="Primary Navigation">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => {
                const isActive = normalizedActive === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span className={styles.navIndex}>{item.index}</span>
                      <span>{item.label}</span>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-rail"
                          className={styles.activeRail}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.meta}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span className={styles.metaText}>Open to Internships</span>
          </div>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
            <span className={styles.menuBtnLabel}>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            className={styles.overlay}
            variants={navMenuOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className={`container ${styles.overlayInner}`}>
              <div className={styles.overlayTop}>
                <span className="mono-label">{PROFILE.brandDisplay} / Navigation</span>
                <span className="mono-label mono-accent">{PROFILE.location}</span>
              </div>

              <motion.ul
                className={styles.overlayList}
                variants={navMenuListVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {NAV_ITEMS.map((item) => (
                  <motion.li key={item.id} variants={navMenuItemVariants}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`${styles.overlayLink} ${
                        normalizedActive === item.id ? styles.overlayActive : ""
                      }`}
                    >
                      <span className={styles.overlayIndex}>{item.index}</span>
                      <span>{item.label}</span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <div className={styles.overlayFooter}>
                <a href={`mailto:${PROFILE.email}`} className={styles.overlayEmail}>
                  {PROFILE.email}
                </a>
                <p className="mono-label">
                  {PROFILE.fullName} · B.Tech CSE (Core)
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
