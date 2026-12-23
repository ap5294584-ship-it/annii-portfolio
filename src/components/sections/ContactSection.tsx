"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { LazyChromeSculpture } from "@/components/three/LazyChromeSculpture";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { useSmoothScroll } from "@/lib/motion/SmoothScrollProvider";
import { prefersReducedMotion } from "@/lib/motion/config";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const { scrollTo } = useSmoothScroll();
  const ctaRef = useRef<HTMLElement>(null);

  // Smooth mouse-reactive dark metallic sheen (zero React re-renders)
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let tx = 50;
    let ty = 50;
    let cx = 50;
    let cy = 50;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      ty = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    };

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.setProperty("--mx", `${cx.toFixed(2)}%`);
      el.style.setProperty("--my", `${cy.toFixed(2)}%`);
      rafId = requestAnimationFrame(tick);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  const socials = PROFILE.socialLinks.filter((link) => link.external);

  return (
    <>
      {/* Full-screen closing Contact CTA section */}
      <section
        id="contact"
        ref={ctaRef}
        className={styles.contactCta}
        aria-labelledby="contact-heading"
      >
        {/* Interactive dark metallic surface reacting to cursor */}
        <div className={styles.metallicSurface} aria-hidden="true" />
        <div className={styles.brushedLines} aria-hidden="true" />

        {/* Subtle closing chrome-and-red 3D sculpture */}
        <div className={styles.orbBackdrop} aria-hidden="true">
          <LazyChromeSculpture variant="contact" className={styles.orbCanvas} />
        </div>

        <div className={`container ${styles.ctaInner}`} data-scroll-enter="up">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span className="mono-label">04 / Contact</span>
          </div>

          <h2 id="contact-heading" className={styles.headline}>
            <span className={styles.headlineLine}>Let&apos;s Build Something</span>
            <span className={`${styles.headlineLine} ${styles.redAccent}`}>
              Extraordinary
            </span>
          </h2>

          <p className={styles.tagline}>
            Engineering modern web interfaces, Python prototypes, and AI-driven
            software—available for internships and meaningful technical
            collaboration.
          </p>

          <div className={styles.ctaActions}>
            <MagneticLink>
              <a
                href={`mailto:${PROFILE.email}`}
                className={styles.primaryCta}
                data-cursor="MAIL"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={19} strokeWidth={2} />
              </a>
            </MagneticLink>

            <CopyEmailButton email={PROFILE.email} className={styles.copyBtn} />
          </div>
        </div>
      </section>

      {/* Minimal 3-column Footer */}
      <footer className={styles.footer} aria-label="Site Footer">
        <div className={`container ${styles.footerInner}`}>
          <div className={styles.footerTop}>
            {/* Brand column with Annii logo */}
            <div className={styles.brandCol}>
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#hero");
                }}
                className={styles.logo}
                data-cursor="TOP"
                aria-label={`${PROFILE.brandDisplay} home`}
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
                    <linearGradient
                      id="anniiFooterGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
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
                    stroke="url(#anniiFooterGrad)"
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
                  <span className={styles.logoDot}>.</span>
                </span>
              </a>
              <p className={styles.brandNote}>
                B.Tech CSE (Core) · {PROFILE.education.institution}
              </p>
            </div>

            {/* Three link columns: Navigation, Socials, Contact */}
            <div className={styles.columnsGrid}>
              <div className={styles.linkCol}>
                <h3 className={styles.colTitle}>Navigation</h3>
                <ul className={styles.colList}>
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(`#${item.id}`);
                        }}
                        className={styles.colLink}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.linkCol}>
                <h3 className={styles.colTitle}>Socials</h3>
                <ul className={styles.colList}>
                  {socials.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.colLink}
                        data-cursor="OPEN"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={13} strokeWidth={1.7} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.linkCol}>
                <h3 className={styles.colTitle}>Contact</h3>
                <ul className={styles.colList}>
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className={styles.colLinkEmail}
                      data-cursor="MAIL"
                    >
                      {PROFILE.email}
                    </a>
                  </li>
                  <li className={styles.colMeta}>{PROFILE.location}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
            </p>
            <div className={styles.bottomLinks}>
              <a href="/llms.txt" className={styles.bottomLink}>
                llms.txt
              </a>
              <a href="/profile.json" className={styles.bottomLink}>
                profile.json
              </a>
              <button
                type="button"
                onClick={() => scrollTo("#hero")}
                className={styles.bottomLink}
                data-cursor="TOP"
              >
                Back to Top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
