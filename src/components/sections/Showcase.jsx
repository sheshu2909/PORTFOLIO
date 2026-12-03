import { motion } from "framer-motion";
import { showcaseItems } from "../../config/siteConfig";
import SectionHeading from "../ui/SectionHeading";
import TiltCard from "../ui/TiltCard";

const ease = [0.22, 1, 0.36, 1];

/**
 * Technology showcase — an interactive bento grid of conceptual visuals.
 * Two feature cards on top, four compact cards below; each one tilts
 * toward the pointer and carries a soft spotlight.
 */
export default function Showcase() {
  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-ink py-24 sm:py-32"
      aria-label="Technology showcase"
    >
      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[32rem] w-[64rem] -translate-x-1/2 rounded-full bg-steel-400/[0.07] blur-[150px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mist/10 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(242,232,213,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(242,232,213,0.06) 1px, transparent 1px)",
            backgroundSize: "84px 84px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black 0%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black 0%, transparent 75%)",
          }}
        />
      </div>

      <div className="container-site relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Tech Showcase"
            title="Systems in Focus"
            align="left"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="max-w-md text-sm font-light leading-relaxed text-mist/55 sm:text-base lg:pb-2 lg:text-right"
          >
            A visual look at the systems and ideas I&rsquo;m exploring —
            networks, operating systems, encryption and the tools that tie them
            together.
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {showcaseItems.map((item, i) => (
            <motion.div
              key={item.variant}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.7, ease, delay: (i % 2) * 0.08 }}
              className={`h-full ${
                i < 2 ? "lg:col-span-6" : "lg:col-span-3"
              }`}
            >
              <TiltCard className="flex flex-col overflow-hidden rounded-[1.75rem] border border-mist/[0.07] bg-ink-soft shadow-2xl shadow-black/40 transition-colors duration-500 hover:border-steel-500/35">
                <div className="p-2.5 pb-0">
                  <div className="relative aspect-[8/5] overflow-hidden rounded-[1.3rem] border border-mist/5 bg-ink">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover brightness-[0.88] saturate-[0.9] transition duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-ink/20 transition-opacity duration-700 group-hover:opacity-60" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-mist/5" />
                  </div>
                </div>

                <div className="mt-auto flex items-start justify-between gap-4 px-5 pb-5 pt-4">
                  <div className="min-w-0">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.32em] text-mist/60 sm:text-[9px]">
                      {item.tag}
                    </p>
                    <h3 className="mt-1.5 text-sm font-bold uppercase text-mist/90 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[11px] font-light leading-relaxed text-mist/55 sm:text-xs">
                      {item.description}
                    </p>
                  </div>
                  <span aria-hidden="true" className="shrink-0 text-lg font-black leading-none text-mist/10 sm:text-xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
