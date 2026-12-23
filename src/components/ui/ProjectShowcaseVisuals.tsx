import styles from "./ProjectShowcaseVisuals.module.css";

export type ShowcaseVisualId = "jarvis-core" | "reunite-dual" | "web-matrix" | "cloud-tower";

/**
 * Four distinct pure-CSS 3D tech/robot visuals matching each Project showcase
 * slide, rendered with metallic silver bevels, deep shadows, and glowing red
 * accents. Zero WebGL cost and crisp at any DPI.
 */
export function ProjectShowcaseVisual({ id }: { id: ShowcaseVisualId }) {
  if (id === "jarvis-core") {
    return (
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.haloRed} />
        <div className={styles.botRig}>
          <div className={`${styles.botRing} ${styles.botRingA}`} />
          <div className={`${styles.botRing} ${styles.botRingB}`} />
          <div className={styles.botChassis}>
            <div className={`${styles.bFace} ${styles.bfFront}`}>
              <span className={styles.botEye} />
              <span className={styles.botWave} />
            </div>
            <div className={`${styles.bFace} ${styles.bfBack}`}>
              <span className={styles.botGrid} />
            </div>
            <div className={`${styles.bFace} ${styles.bfRight}`}>
              <span className={styles.botVent} />
            </div>
            <div className={`${styles.bFace} ${styles.bfLeft}`}>
              <span className={styles.botVent} />
            </div>
            <div className={`${styles.bFace} ${styles.bfTop}`} />
            <div className={`${styles.bFace} ${styles.bfBottom}`} />
          </div>
          <div className={styles.botCoreGlow} />
        </div>
      </div>
    );
  }

  if (id === "reunite-dual") {
    return (
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.haloSilver} />
        <div className={styles.dualRig}>
          <div className={styles.dualRingOuter} />
          <div className={`${styles.dualNode} ${styles.dualNodeA}`}>
            <span className={styles.nodeInner} />
          </div>
          <div className={`${styles.dualNode} ${styles.dualNodeB}`}>
            <span className={styles.nodeInnerRed} />
          </div>
          <div className={styles.dualBridge} />
          <div className={styles.dualOrbitRing} />
        </div>
      </div>
    );
  }

  if (id === "web-matrix") {
    return (
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.haloCrimson} />
        <div className={styles.uiRig}>
          <div className={`${styles.uiSheet} ${styles.sheetBack}`}>
            <span className={styles.sheetGrid} />
          </div>
          <div className={`${styles.uiSheet} ${styles.sheetMid}`}>
            <div className={styles.sheetDots}>
              <i />
              <i />
              <i />
            </div>
            <span className={styles.sheetHeroBar} />
            <div className={styles.sheetCols}>
              <span />
              <span />
            </div>
          </div>
          <div className={`${styles.uiSheet} ${styles.sheetFront}`}>
            <span className={styles.sheetBadge}>HTML · CSS · JS</span>
            <span className={styles.sheetPulseLine} />
          </div>
        </div>
      </div>
    );
  }

  // cloud-tower — Gunmetal modular controller / cloud data lab stack
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.haloSlate} />
      <div className={styles.towerRig}>
        <div className={`${styles.rackPlate} ${styles.rack1}`}>
          <span className={styles.rackLed} />
          <span className={styles.rackLabel}>GCP · LABS</span>
        </div>
        <div className={`${styles.rackPlate} ${styles.rack2}`}>
          <span className={styles.rackLed} />
          <span className={styles.rackLabel}>BIGQUERY · SQL</span>
        </div>
        <div className={`${styles.rackPlate} ${styles.rack3}`}>
          <span className={styles.rackLed} />
          <span className={styles.rackLabel}>DATA · ANALYTICS</span>
        </div>
        <div className={`${styles.rackPlate} ${styles.rack4}`}>
          <span className={styles.rackLedSilver} />
          <span className={styles.rackLabel}>CORE · STACK</span>
        </div>
        <span className={styles.towerBusLeft} />
        <span className={styles.towerBusRight} />
      </div>
    </div>
  );
}
