import styles from "./ProjectShowcaseVisuals.module.css";

export type ShowcaseVisualId =
  | "jarvis-core"
  | "reunite-dual"
  | "game-engine"
  | "repo-graph"
  | "cloud-tower";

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

  if (id === "game-engine") {
    return (
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.haloCrimson} />
        <div className={styles.gameRig}>
          {/* 3D Unity terrain grid floor */}
          <div className={styles.gameGridFloor}>
            <span className={styles.gameAxisX} />
            <span className={styles.gameAxisZ} />
          </div>
          {/* Floating 3D player prism + orbital camera arc */}
          <div className={styles.gameOrbitArc} />
          <div className={styles.gamePlayer}>
            <span className={`${styles.gFace} ${styles.gfFront}`} />
            <span className={`${styles.gFace} ${styles.gfBack}`} />
            <span className={`${styles.gFace} ${styles.gfRight}`} />
            <span className={`${styles.gFace} ${styles.gfLeft}`} />
            <span className={`${styles.gFace} ${styles.gfTop}`} />
          </div>
          {/* Collectible nodes */}
          <span className={`${styles.pickupNode} ${styles.pickupA}`} />
          <span className={`${styles.pickupNode} ${styles.pickupB}`} />
          <span className={styles.gameBadge}>UNITY · C# · 3D</span>
        </div>
      </div>
    );
  }

  if (id === "repo-graph") {
    return (
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.haloGraph} />
        <div className={styles.graphRig}>
          <span className={`${styles.edge} ${styles.edgeA}`} />
          <span className={`${styles.edge} ${styles.edgeB}`} />
          <span className={`${styles.edge} ${styles.edgeC}`} />
          <span className={`${styles.edge} ${styles.edgeD}`} />
          <div className={`${styles.gNode} ${styles.gNodeRoot}`}>
            <span>REPO</span>
          </div>
          <div className={`${styles.gNode} ${styles.gNodeMidL}`}>
            <span>README</span>
          </div>
          <div className={`${styles.gNode} ${styles.gNodeMidR}`}>
            <span>GEMMA 4</span>
          </div>
          <div className={`${styles.gNode} ${styles.gNodeLeaf}`}>
            <span>FLOW GRAPH</span>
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
