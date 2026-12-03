import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Pointer-tracking card with a subtle 3D tilt and a moving spotlight.
 * Used by the technology showcase grid.
 */
export default function TiltCard({ children, className = "", max = 6 }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [max, -max]), {
    stiffness: 160,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-max, max]), {
    stiffness: 160,
    damping: 20,
  });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${glowX}% ${glowY}%, rgba(198,75,22,0.16), transparent 65%)`;

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px);
    my.set(py);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <div className="h-full [perspective:1100px]">
      <motion.div
        ref={ref}
        onMouseMove={reduceMotion ? undefined : handleMove}
        onMouseLeave={reset}
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        whileHover={reduceMotion ? undefined : { scale: 1.012 }}
        transition={{ type: "spring", stiffness: 160, damping: 20 }}
        className={`group relative h-full ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { background: spotlight }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        {children}
      </motion.div>
    </div>
  );
}
