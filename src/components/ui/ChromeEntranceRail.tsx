/**
 * Pure CSS-variable driven top chrome scroll progress rail.
 * Zero React state updates or re-renders during scroll.
 */
export function ChromeEntranceRail() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        zIndex: 75,
        pointerEvents: "none",
        background: "rgba(255, 255, 255, 0.04)",
      }}
    >
      <div
        style={{
          height: "100%",
          width: "100%",
          transformOrigin: "left center",
          transform: "scaleX(var(--scroll-progress, 0.015))",
          background:
            "linear-gradient(90deg, #cfd4da 0%, #ff2a3c 68%, #b81224 100%)",
          boxShadow: "0 0 12px rgba(255, 42, 60, 0.45)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
