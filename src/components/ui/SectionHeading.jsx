import { motion } from "framer-motion";

/**
 * Section heading block with eyebrow label + oversized title.
 * `tone` = "dark" (default) | "light" (for white sections).
 */
export default function SectionHeading({
  eyebrow,
  title,
  tone = "dark",
  align = "center",
  className = "",
}) {
  const isDark = tone === "dark";
  const alignCls =
    align === "center"
      ? "items-center text-center"
      : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignCls} ${className}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] ${
            isDark ? "text-mist/60" : "text-ink/60"
          }`}
        >
          <span
            className={`h-px w-8 ${isDark ? "bg-mist/40" : "bg-ink/40"}`}
          />
          {eyebrow}
          <span
            className={`h-px w-8 ${isDark ? "bg-mist/40" : "bg-ink/40"}`}
          />
        </motion.span>
      )}
      <div className="relative">
        <GradientHeading title={title} isDark={isDark} />
      </div>
    </div>
  );
}

function GradientHeading({ title, isDark }) {
  const words = String(title).split(" ");
  const gradientClass = isDark ? "text-gradient" : "text-gradient-light";

  return (
    <h2
      className="font-fluid-sm uppercase"
      aria-label={title}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-visible whitespace-pre">
          <motion.span
            className={`inline-block will-change-transform ${gradientClass}`}
            initial={{ opacity: 0, y: "0.6em", rotateX: 35 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
              delay: i * 0.08,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}
