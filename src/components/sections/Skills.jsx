import { motion } from "framer-motion";
import { Code2, ShieldCheck, Monitor, Boxes } from "lucide-react";
import { skills } from "../../config/siteConfig";
import SectionHeading from "../ui/SectionHeading";

const iconMap = {
  code: Code2,
  shield: ShieldCheck,
  monitor: Monitor,
  toolbox: Boxes,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative rounded-t-[2.5rem] bg-ink text-mist sm:rounded-t-[3.5rem]"
      aria-label="My skills"
    >
      {/* soft top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-steel-400/10 to-transparent"
      />

      <div className="container-site relative py-24 sm:py-32">
        <SectionHeading
          eyebrow="My Toolkit"
          title="My Skills"
          tone="dark"
          className="mb-6"
        />

        <p className="mx-auto mb-16 max-w-xl text-center text-sm font-light leading-relaxed text-mist/55 sm:text-base">
          Foundations I am actively building as a cybersecurity student —
          honest, practical knowledge across programming, security, systems and
          tools.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] || Boxes;
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-mist/[0.07] bg-ink-soft p-7 shadow-lg shadow-black/20 transition-colors duration-500 hover:border-steel-500/35"
              >
                {/* hover gradient veil */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-primary opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary text-ink shadow-lg shadow-steel-400/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                <h3 className="mb-5 text-lg font-bold uppercase text-mist">
                  {skill.title}
                </h3>

                <ul className="flex flex-col gap-3.5">
                  {skill.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="flex items-center gap-2.5 text-sm font-normal text-mist/75">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-steel-500/50 transition-colors duration-300 group-hover:bg-steel-500" />
                        {item.label}
                      </span>
                      <span className="shrink-0 rounded-full border border-mist/10 bg-mist/[0.04] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-mist/55">
                        {item.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
