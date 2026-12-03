import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * Magnetic wrapper — the child gently follows the cursor
 * and snaps back when the pointer leaves. Drop-in: <Magnetic>…</Magnetic>
 */
export default function Magnetic({
  children,
  strength = 0.35,
  className = "",
  ...rest
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [hovered, setHovered] = useState(false);
  const sx = useSpring(x, { stiffness: 150, damping: 15, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 150, damping: 15, mass: 0.2 });

  const handleMouse = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={reduceMotion ? undefined : { x: sx, y: sy }}
      onMouseMove={reduceMotion ? undefined : hovered ? handleMouse : undefined}
      onMouseEnter={reduceMotion ? undefined : () => setHovered(true)}
      onMouseLeave={reduceMotion ? undefined : reset}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
