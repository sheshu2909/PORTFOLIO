import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * Character-by-character scroll-reveal.
 * Each character fades from 0.2 → 1 based on the section's scroll progress.
 * Words are kept intact so line breaks never split a word.
 */
export default function CharReveal({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.3,
  });

  const total = text.length;
  let cursor = 0;

  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, wi, allWords) => {
        const startIndex = cursor;
        cursor += word.length + 1; // account for the space
        return (
          <Fragment key={`${word}-${wi}`}>
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((char, ci) => (
                <Char
                  key={`${char}-${ci}`}
                  char={char}
                  index={startIndex + ci}
                  total={total}
                  progress={progress}
                />
              ))}
            </span>
            {wi < allWords.length - 1 ? " " : ""}
          </Fragment>
        );
      })}
    </p>
  );
}

function Char({ char, index, total, progress }) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block whitespace-pre will-change-[opacity]"
    >
      {char}
    </motion.span>
  );
}
