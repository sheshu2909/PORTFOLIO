import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ShieldCheck, Terminal } from "lucide-react";

/**
 * Interactive security console.
 * A floating glass terminal with a live-scan aesthetic, status readouts
 * and subtle 3D mouse parallax. Replaces the earlier wireframe globe.
 */
export default function HeroVisual() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 70,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 70,
    damping: 18,
  });

  const handleMouse = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const lines = [
    { type: "cmd", text: "$ whoami" },
    { type: "out", text: "sheshuraaj — cybersecurity student" },
    { type: "cmd", text: "$ nmap -sV 10.0.0.0/24" },
    { type: "ok", text: "12 hosts up  ·  3 services found" },
    { type: "cmd", text: "$ python3 encrypt.py" },
    { type: "ok", text: "AES-256 pipeline ready" },
  ];

  return (
    <div
      ref={ref}
      onMouseMove={reduceMotion ? undefined : handleMouse}
      onMouseLeave={
        reduceMotion
          ? undefined
          : () => {
              mx.set(0);
              my.set(0);
            }
      }
      className="relative mx-auto w-full max-w-[520px] select-none"
      aria-hidden="true"
    >
      {/* ambient glow */}
      <div className="absolute inset-0 -z-10 scale-125 bg-[radial-gradient(circle_at_50%_45%,rgba(200,80,30,0.16)_0%,rgba(138,120,98,0.06)_45%,transparent_72%)] blur-2xl" />

      {/* slow orbit ring behind the console */}
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-[118%] w-[118%] rounded-full border border-dashed border-steel-400/20"
        style={{ animation: "spinZ 44s linear infinite" }}
      />

      {/* floating wrapper */}
      <motion.div
        className="relative"
        animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="relative [perspective:1100px]"
          style={reduceMotion ? undefined : { rotateX, rotateY }}
        >
          <div className="relative">
            {/* console card */}
            <div className="relative overflow-hidden rounded-[1.6rem] border border-mist/10 bg-[#14100C]/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9),0_0_90px_-30px_rgba(200,80,30,0.3)] backdrop-blur-xl">
              {/* top bar */}
              <div className="flex items-center gap-3 border-b border-mist/[0.07] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF5F57]/80" />
                  <span className="h-2 w-2 rounded-full bg-[#FEBC2E]/80" />
                  <span className="h-2 w-2 rounded-full bg-[#28C840]/80" />
                </div>
                <span className="truncate font-mono text-[8px] uppercase tracking-[0.28em] text-mist/55 sm:text-[9px]">
                  sheshu@portfolio
                  <span className="hidden sm:inline"> — secure shell</span>
                </span>
              </div>

              {/* terminal body */}
              <div className="px-4 py-4 font-mono text-[10px] leading-[1.9] sm:px-6 sm:py-5 sm:text-[11.5px]">
                <motion.div
                  initial={reduceMotion ? false : "hidden"}
                  animate="show"
                  variants={{
                    hidden: {},
                    show: {
                      transition: { staggerChildren: 0.16, delayChildren: 1 },
                    },
                  }}
                >
                  {lines.map((line, i) => (
                    <motion.p
                      key={i}
                      variants={{
                        hidden: { opacity: 0, x: -6 },
                        show: { opacity: 1, x: 0 },
                      }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className={
                        line.type === "cmd"
                          ? "text-mist/55"
                          : line.type === "ok"
                            ? "text-ember-light"
                            : "text-mist/85"
                      }
                    >
                      {line.type === "ok" && (
                        <span className="mr-1.5 text-ember-light">✓</span>
                      )}
                      {line.text}
                    </motion.p>
                  ))}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.1 }}
                    className="text-mist/55"
                  >
                    ${" "}
                    <motion.span
                      animate={reduceMotion ? undefined : { opacity: [1, 0, 1] }}
                      transition={{ duration: 1.1, repeat: Infinity }}
                      className="inline-block h-3 w-[6px] translate-y-[2px] bg-ember-light/90"
                    />
                  </motion.p>
                </motion.div>
              </div>

              {/* status strip */}
              <div className="grid grid-cols-3 border-t border-mist/[0.07] text-center">
                <StatusCell label="Threat level" value="LOW" accent />
                <StatusCell label="Hosts" value="12" border />
                <StatusCell label="Cipher" value="AES-256" />
              </div>

              {/* scanline */}
              <motion.div
                className={`pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-steel-400/[0.08] to-transparent ${reduceMotion ? "hidden" : ""}`}
                animate={reduceMotion ? undefined : { y: ["-30%", "480%"] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* floating protected badge */}
            <motion.div
              initial={false}
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute -right-3 -top-12 z-20 flex items-center gap-2.5 rounded-2xl border border-mist/12 bg-ink-soft/90 px-3.5 py-2.5 shadow-2xl shadow-black/50 backdrop-blur-md sm:-right-4"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-ink">
                <ShieldCheck size={15} strokeWidth={2.2} />
              </span>
              <div className="pr-1">
                <p className="text-[7px] font-semibold uppercase tracking-[0.25em] text-mist/60">
                  Status
                </p>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-mist/90">
                  Protected
                </p>
              </div>
            </motion.div>

            {/* floating stack badge */}
            <motion.div
              initial={false}
              animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
              transition={{
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                },
              }}
              className="absolute -bottom-5 left-2 z-20 flex items-center gap-2 rounded-full border border-mist/12 bg-ink-soft/90 px-4 py-2 shadow-2xl shadow-black/50 backdrop-blur-md sm:left-4"
            >
              <Terminal size={12} className="text-steel-500" />
              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-mist/70">
                Python · C
              </span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function StatusCell({ label, value, accent = false, border = false }) {
  return (
    <div
      className={`px-2 py-2.5 sm:py-3 ${
        border ? "border-x border-mist/[0.07]" : ""
      }`}
    >
      <p className="text-[7px] font-semibold uppercase tracking-[0.22em] text-mist/55 sm:text-[8px]">
        {label}
      </p>
      <p
        className={`mt-0.5 text-[9px] font-bold tracking-[0.12em] sm:text-[10px] ${
          accent ? "text-ember-light" : "text-mist/80"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
