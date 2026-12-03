import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { profile } from "../../config/siteConfig";
import HeroVisual from "../visuals/HeroVisual";
import Magnetic from "../ui/Magnetic";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { scrollY } = useScroll();
  const yVisual = useTransform(scrollY, [0, 800], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 sm:pt-28"
      aria-label="Introduction"
    >
      {/* decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(242,232,213,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(242,232,213,0.05) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, black 0%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, black 0%, transparent 70%)",
          }}
        />
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-ember/10 blur-[140px]" />
      </div>

      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        {/* ── Text column ─────────────────────────────────── */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
            className="mb-6 text-[11px] font-semibold uppercase tracking-[0.4em] text-mist/60 sm:text-xs"
          >
            <span className="mr-3 inline-block h-2 w-2 animate-pulse rounded-full bg-gradient-primary align-middle" />
            {profile.role}
          </motion.p>

          <h1
            className="font-display uppercase leading-[0.94]"
            aria-label={`Hi, I'm ${profile.name}`}
          >
            <motion.span
              initial={{ opacity: 0, y: "0.6em" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.45 }}
              className="block overflow-hidden"
            >
              <span className="block text-[clamp(1.75rem,4vw,3.25rem)] tracking-[-0.02em] text-mist/90">
                HI, I&rsquo;M
              </span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: "0.6em" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.6 }}
              className="block overflow-hidden"
            >
              <span className="text-gradient block whitespace-nowrap text-[clamp(1.9rem,10vw,4.2rem)] leading-[0.95] tracking-[-0.02em] lg:text-[clamp(2.4rem,6.4vw,5.8rem)]">
                {profile.name}
              </span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.8 }}
            className="mx-auto mt-8 max-w-xl text-base font-light leading-relaxed text-mist/70 sm:text-lg lg:mx-0"
          >
            {profile.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.95 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
          >
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-primary px-9 py-4 text-xs font-bold uppercase tracking-[0.25em] text-ink shadow-xl shadow-black/40 transition-transform duration-300 hover:scale-[1.03] active:scale-95"
              >
                Contact Me
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full border border-mist/15 px-9 py-4 text-xs font-bold uppercase tracking-[0.25em] text-mist transition-colors duration-300 hover:border-ember/60 hover:bg-ember/10 hover:text-ember-light"
              >
                View Projects
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* ── Visual column ────────────────────────────────── */}
        <motion.div
          style={{ y: yVisual, opacity }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.7 }}
          className="relative z-0"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        style={{ opacity }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-hidden="true"
      >
        <MousePointer2 size={14} className="text-mist/55" />
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block h-10 w-px bg-gradient-to-b from-steel-500/70 to-transparent"
        />
      </motion.div>
    </section>
  );
}
