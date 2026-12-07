import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left shadow-[0_0_12px_var(--cyan)]"
      style={{ scaleX: width, background: "var(--gradient-rainbow)" }}
    />
  );
}

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
    const onMove = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!fine) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[55] hidden lg:block"
      style={{
        background: `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, color-mix(in oklab, var(--cyan) 9%, transparent), color-mix(in oklab, var(--violet) 4%, transparent) 38%, transparent 68%)`,
      }}
    />
  );
}
