import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!media.matches) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, textarea");
      setHoveringInteractive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReducedMotion, visible]);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
    >
      <div
        className="fixed top-0 left-0 rounded-full border transition-transform duration-150 ease-out"
        style={{
          width: hoveringInteractive ? 38 : 26,
          height: hoveringInteractive ? 38 : 26,
          borderColor: hoveringInteractive
            ? "rgba(229, 9, 20, 0.85)"
            : "rgba(255, 255, 255, 0.28)",
          backgroundColor: hoveringInteractive
            ? "rgba(229, 9, 20, 0.08)"
            : "transparent",
          transform: `translate3d(${pos.x - (hoveringInteractive ? 19 : 13)}px, ${
            pos.y - (hoveringInteractive ? 19 : 13)
          }px, 0)`,
        }}
      />
      <div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#E50914]"
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
      />
    </div>
  );
};
