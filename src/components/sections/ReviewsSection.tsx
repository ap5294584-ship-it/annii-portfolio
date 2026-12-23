"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquarePlus, Star, Trash2, Upload, X } from "lucide-react";
import { useSmoothScroll } from "@/lib/motion/SmoothScrollProvider";
import { MOTION_EASE, prefersReducedMotion } from "@/lib/motion/config";
import styles from "./ReviewsSection.module.css";

interface ReviewItem {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly badge: string;
  readonly rating: number;
  readonly quote: string;
  readonly avatar: string;
  readonly isSample?: boolean;
}

const STORAGE_KEY = "annii_portfolio_reviews_v1";

const PRESET_AVATARS = [
  { id: "av1", label: "Cyber Visor", src: "/images/avatars/avatar-01.svg" },
  { id: "av2", label: "Core Hex", src: "/images/avatars/avatar-02.svg" },
  { id: "av3", label: "Synth Unit", src: "/images/avatars/avatar-03.svg" },
] as const;

/**
 * Clearly labeled replaceable template slots (zero fabricated testimonials
 * or fake client names). Swap avatar SVGs in /public/images/avatars/ or submit
 * a real review via the interactive drawer below.
 */
const DEFAULT_REVIEWS: readonly ReviewItem[] = [
  {
    id: "slot-01",
    name: "Reviewer Slot 01",
    role: "Project Teammate · Replaceable",
    badge: "Sample Slot",
    rating: 5,
    quote:
      "Replace with feedback from a REUNITE mini-project teammate or study partner—or submit a live review below.",
    avatar: "/images/avatars/avatar-01.svg",
    isSample: true,
  },
  {
    id: "slot-02",
    name: "Reviewer Slot 02",
    role: "Faculty / Mentor · Replaceable",
    badge: "Sample Slot",
    rating: 5,
    quote:
      "Replace with a note on Anurag's B.Tech CSE coursework, Python learning, or technical presentation.",
    avatar: "/images/avatars/avatar-02.svg",
    isSample: true,
  },
  {
    id: "slot-03",
    name: "Reviewer Slot 03",
    role: "Collaborator · Replaceable",
    badge: "Sample Slot",
    rating: 5,
    quote:
      "Replace with feedback from a frontend development or GitHub collaborator after shipping a build together.",
    avatar: "/images/avatars/avatar-03.svg",
    isSample: true,
  },
];

function ReviewCard({
  review,
  index,
  visible,
  onDelete,
}: {
  review: ReviewItem;
  index: number;
  visible: boolean;
  onDelete?: (id: string) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);

  // Subtle desktop 3D perspective tilt via CSS variables (zero React re-renders)
  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    if (e.pointerType !== "mouse") return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty("--rx", `${((0.5 - py) * 9).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${((px - 0.5) * 11).toFixed(2)}deg`);
    card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${visible ? styles.cardVisible : ""}`}
      style={{ ["--flip-delay" as string]: `${Math.min(index, 5) * 110}ms` }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {/* Metallic silver shimmer sheen overlay */}
      <span className={styles.cardShimmer} aria-hidden="true" />

      {/* Top row: Avatar with rotating silver/red ring + badge */}
      <div className={styles.cardHeader}>
        <div
          className={styles.avatarFloat}
          style={{ animationDelay: `${index * -0.9}s` }}
        >
          <div className={styles.avatarRingWrap}>
            <span className={styles.avatarRing} aria-hidden="true" />
            <img
              src={review.avatar}
              alt={`${review.name} avatar`}
              width={64}
              height={64}
              className={styles.avatarImg}
            />
          </div>
        </div>

        <div className={styles.headerMeta}>
          <span className={`${styles.badge} ${review.isSample ? styles.badgeSample : ""}`}>
            <span className={styles.badgeDot} aria-hidden="true" />
            <span>{review.badge}</span>
          </span>
          {!review.isSample && onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(review.id)}
              className={styles.deleteBtn}
              aria-label={`Remove review by ${review.name}`}
              title="Remove local review"
            >
              <Trash2 size={13} strokeWidth={1.7} />
            </button>
          ) : null}
        </div>
      </div>

      {/* 5 sequentially pulsing glowing red stars */}
      <div
        className={styles.stars}
        role="img"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= review.rating;
          return (
            <span
              key={star}
              className={`${styles.starWrap} ${filled ? styles.starFilled : styles.starEmpty}`}
              style={{ animationDelay: `${(star - 1) * 0.24}s` }}
            >
              <Star
                size={15}
                strokeWidth={1.8}
                fill={filled ? "#ff2a3c" : "none"}
              />
            </span>
          );
        })}
      </div>

      {/* Quote */}
      <blockquote className={styles.quote}>
        &ldquo;{review.quote}&rdquo;
      </blockquote>

      {/* Reviewer identity */}
      <footer className={styles.reviewer}>
        <strong className={styles.reviewerName}>{review.name}</strong>
        <span className={styles.reviewerRole}>{review.role}</span>
      </footer>
    </article>
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [reviews, setReviews] = useState<ReviewItem[]>([...DEFAULT_REVIEWS]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pause, resume } = useSmoothScroll();

  // Form state
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [avatar, setAvatar] = useState<string>(PRESET_AVATARS[0].src);
  const [error, setError] = useState("");

  // Load any user-submitted local reviews safely on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as ReviewItem[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setReviews([...parsed, ...DEFAULT_REVIEWS]);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  // Native IntersectionObserver scroll reveal (staggered 3D flip-up + fade)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0]?.isIntersecting) return;
        setVisible(true);
        obs.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause Lenis & listen for Escape while drawer is open
  useEffect(() => {
    if (drawerOpen) {
      pause();
      document.body.style.overflow = "clip";
    } else {
      resume();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen, pause, resume]);

  const persistUserReviews = (next: ReviewItem[]) => {
    const userOnly = next.filter((r) => !r.isSample);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
    } catch {
      // Ignore quota errors (e.g., large uploaded images)
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file (PNG, JPG, WebP, or SVG).");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setError("Please upload an avatar smaller than 1.5 MB.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanRole = role.trim();
    const cleanQuote = quote.trim();

    if (!cleanName || !cleanRole || !cleanQuote) {
      setError("Please fill in your Name, Role, and short review.");
      return;
    }

    const entry: ReviewItem = {
      id: `user-${Date.now()}`,
      name: cleanName,
      role: cleanRole,
      badge: "Verified Entry",
      rating,
      quote: cleanQuote,
      avatar,
      isSample: false,
    };

    const next = [entry, ...reviews];
    setReviews(next);
    persistUserReviews(next);
    setVisible(true);
    setName("");
    setRole("");
    setQuote("");
    setRating(5);
    setHoverRating(null);
    setAvatar(PRESET_AVATARS[0].src);
    setError("");
    setDrawerOpen(false);
  };

  const handleDelete = (id: string) => {
    const next = reviews.filter((r) => r.id !== id);
    setReviews(next);
    persistUserReviews(next);
  };

  const activeStars = hoverRating ?? rating;

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="reviews-heading"
    >
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Section header */}
        <div className={styles.header}>
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span className="mono-label">Review &amp; Feedback</span>
          </div>

          <h2 id="reviews-heading" className={`display-title ${styles.heading}`}>
            Words from the <span className={styles.redText}>build</span>.
          </h2>

          <p className={styles.subtitle}>
            Replaceable feedback slots ready for peer, faculty, or collaborator
            reviews—or leave a live review below (saved locally in your browser).
          </p>
        </div>

        {/* 3-card row on desktop / smooth snap swipe carousel on tablet & mobile */}
        <div className={styles.cardsTrack} role="list" aria-label="Reviews">
          {reviews.map((review, idx) => (
            <div key={review.id} role="listitem" className={styles.cardSlide}>
              <ReviewCard
                review={review}
                index={idx}
                visible={visible}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>

        {/* Sleek red Leave a Review pill button */}
        <div className={styles.ctaRow}>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={styles.leaveBtn}
            data-cursor="WRITE"
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
          >
            <MessageSquarePlus size={17} strokeWidth={2} />
            <span>Leave a Review</span>
          </button>
          <span className="mono-label">
            Instant preview · Stored locally in this browser
          </span>
        </div>
      </div>

      {/* Dark-glass interactive Review + Avatar Photo Drawer */}
      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setDrawerOpen(false);
            }}
          >
            <motion.div
              className={styles.drawer}
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-drawer-title"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.34, ease: MOTION_EASE.chrome }}
              data-lenis-prevent
            >
              <div className={styles.drawerHead}>
                <div>
                  <span className="mono-label mono-accent">Feedback Wall</span>
                  <h3 id="review-drawer-title" className={styles.drawerTitle}>
                    Leave a Review
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className={styles.closeBtn}
                  aria-label="Close review drawer"
                >
                  <X size={18} strokeWidth={1.8} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.fieldRow}>
                  <label className={styles.field}>
                    <span className="mono-label">Name *</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      maxLength={60}
                      required
                      className={styles.input}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className="mono-label">Tech Role *</span>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Teammate, Mentor, Developer"
                      maxLength={60}
                      required
                      className={styles.input}
                    />
                  </label>
                </div>

                {/* Clickable 1–5 red star picker */}
                <div className={styles.field}>
                  <span className="mono-label">Rating ({rating} / 5)</span>
                  <div className={styles.starPicker} role="radiogroup" aria-label="Select rating">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const lit = value <= activeStars;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} star${value > 1 ? "s" : ""}`}
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          onMouseLeave={() => setHoverRating(null)}
                          className={`${styles.pickerStar} ${lit ? styles.pickerStarLit : ""}`}
                        >
                          <Star
                            size={22}
                            strokeWidth={1.8}
                            fill={lit ? "#ff2a3c" : "none"}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stylized avatar chooser OR photo upload */}
                <div className={styles.field}>
                  <span className="mono-label">Avatar Photo</span>
                  <div className={styles.avatarRow}>
                    <div className={styles.presetGroup}>
                      {PRESET_AVATARS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setAvatar(preset.src)}
                          className={`${styles.presetBtn} ${
                            avatar === preset.src ? styles.presetActive : ""
                          }`}
                          aria-label={`Use ${preset.label} avatar`}
                        >
                          <img
                            src={preset.src}
                            alt={preset.label}
                            width={42}
                            height={42}
                            className={styles.presetImg}
                          />
                        </button>
                      ))}
                    </div>

                    <label className={styles.uploadLabel}>
                      <Upload size={14} strokeWidth={1.8} />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className={styles.fileInput}
                      />
                    </label>
                  </div>
                </div>

                <label className={styles.field}>
                  <span className="mono-label">Short Review *</span>
                  <textarea
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share a brief note on collaboration, learning, or projects..."
                    maxLength={240}
                    rows={3}
                    required
                    className={styles.textarea}
                  />
                </label>

                {error ? <p className={styles.errorText}>{error}</p> : null}

                <div className={styles.formActions}>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className={styles.cancelBtn}
                  >
                    Cancel
                  </button>
                  <button type="submit" className={styles.submitBtn}>
                    Publish Review
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
