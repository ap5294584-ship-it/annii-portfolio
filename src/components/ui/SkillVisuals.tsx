import styles from "./SkillVisuals.module.css";

/**
 * Pure-CSS 3D geometric visual for Skill Section 1 (Software & Web Engineering).
 * Angled stacked metallic-silver code planes + rotating red node wireframes.
 */
export function WebEngineeringVisual() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.glowRed} />
      <div className={styles.isoRig}>
        <div className={`${styles.codePlane} ${styles.planeBack}`}>
          <span className={styles.planeBar} />
          <span className={styles.planeLines} />
        </div>
        <div className={`${styles.codePlane} ${styles.planeMid}`}>
          <div className={styles.planeHeader}>
            <span className={styles.dotRed} />
            <span className={styles.dotSilver} />
            <span className={styles.dotSilver} />
          </div>
          <span className={styles.codeBlockWide} />
          <span className={styles.codeBlockSplit} />
          <span className={styles.codeBlockShort} />
        </div>
        <div className={`${styles.codePlane} ${styles.planeFront}`}>
          <span className={styles.brace}>{"{ }"}</span>
          <span className={styles.frontTag}>HTML · CSS · JS · PY</span>
        </div>
        <div className={styles.orbitSquare} />
        <div className={styles.orbitSquareAlt} />
      </div>
    </div>
  );
}

/**
 * Pure-CSS 3D architectural stack visual for Skill Section 3
 * (System Architecture & UI Design).
 * Multi-tier isometric metallic-silver layers linked by glowing red vertical conduits.
 */
export function ArchitectureVisual() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.glowRedAlt} />
      <div className={styles.archRig}>
        <div className={`${styles.archTier} ${styles.tierTop}`}>
          <div className={styles.uiGrid}>
            <span />
            <span />
            <span className={styles.uiGridAccent} />
            <span />
          </div>
          <span className={styles.tierLabel}>UI · LAYOUT</span>
        </div>
        <div className={`${styles.archTier} ${styles.tierMid}`}>
          <span className={styles.tierBar} />
          <span className={styles.tierLabel}>GIT · DEPLOY</span>
        </div>
        <div className={`${styles.archTier} ${styles.tierBase}`}>
          <span className={styles.tierCore} />
          <span className={styles.tierLabel}>CLOUD · CORE</span>
        </div>

        {/* Glowing red vertical spine conduits linking tiers */}
        <span className={`${styles.conduit} ${styles.conduitL}`} />
        <span className={`${styles.conduit} ${styles.conduitR}`} />
        <span className={`${styles.nodePulse} ${styles.pulseTop}`} />
        <span className={`${styles.nodePulse} ${styles.pulseMid}`} />
        <span className={`${styles.nodePulse} ${styles.pulseBot}`} />
      </div>
    </div>
  );
}

/**
 * Sleek metallic silver-and-red tech badge for Skill Section 2
 * (AI, Automation & Robotics).
 */
export function TechBadge({ label }: { label: string }) {
  return (
    <div className={styles.badge}>
      <span className={styles.badgeLed} aria-hidden="true" />
      <span className={styles.badgeText}>{label}</span>
      <span className={styles.badgeCorner} aria-hidden="true" />
    </div>
  );
}
