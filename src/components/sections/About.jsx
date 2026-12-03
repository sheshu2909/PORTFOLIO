import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "../../config/siteConfig";
import SectionHeading from "../ui/SectionHeading";
import CharReveal from "../effects/CharReveal";
import Magnetic from "../ui/Magnetic";

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink py-28"
      aria-label="About me"
    >
      {/* decorative 3D objects */}
      <DecorativeShapes />

      <div className="container-site relative z-10 flex flex-col items-center text-center">
        <SectionHeading
          eyebrow="Who I Am"
          title="About Me"
          tone="dark"
          className="mb-14"
        />

        <div className="w-full max-w-3xl">
          <CharReveal
            text={profile.about}
            className="text-base font-light leading-relaxed text-mist/75 sm:text-xl sm:leading-relaxed"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mt-14"
        >
          <Magnetic strength={0.25}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-primary px-10 py-4 text-xs font-bold uppercase tracking-[0.25em] text-ink shadow-xl shadow-black/40 transition-transform duration-300 hover:scale-[1.03] active:scale-95"
            >
              Contact Me
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}

function DecorativeShapes() {
  const shape = "pointer-events-none absolute select-none";
  return (
    <>
      {/* top-left gradient ring */}
      <motion.div
        aria-hidden="true"
        className={`${shape} -left-24 -top-16 hidden lg:block`}
        animate={{ y: [0, -24, 0], rotate: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="h-72 w-72 rounded-full"
          style={{
            border: "1.5px solid rgba(242,232,213,0.22)",
            borderTopColor: "rgba(198,75,22,0.85)",
            background:
              "radial-gradient(circle, rgba(242,232,213,0.04), transparent 65%)",
          }}
        />
      </motion.div>

      {/* top-right glowing orb */}
      <motion.div
        aria-hidden="true"
        className={`${shape} -right-20 top-24 hidden xl:block`}
        animate={{ y: [0, 28, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="h-48 w-48 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 32% 30%, #E8793F 0%, #9C3A10 55%, transparent 75%)",
            boxShadow: "0 0 80px 10px rgba(198,75,22,0.2)",
            opacity: 0.8,
          }}
        />
      </motion.div>

      {/* bottom-left small sphere */}
      <motion.div
        aria-hidden="true"
        className={`${shape} -bottom-10 left-[12%] hidden sm:block`}
        animate={{ y: [0, -20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="h-28 w-28 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #F2E8D5, #8A7862 70%)",
            boxShadow: "0 0 50px 4px rgba(242,232,213,0.16)",
            opacity: 0.7,
          }}
        />
      </motion.div>

      {/* bottom-right dashed torus */}
      <motion.div
        aria-hidden="true"
        className={`${shape} -bottom-16 right-[8%] hidden lg:block`}
        animate={{ rotate: [0, -90, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <div
          className="h-56 w-56 rounded-full"
          style={{
            border: "2px dashed rgba(138,120,98,0.5)",
            background:
              "radial-gradient(circle, rgba(242,232,213,0.04), transparent 60%)",
          }}
        />
      </motion.div>
    </>
  );
}
