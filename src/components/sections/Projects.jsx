import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { projects } from "../../config/siteConfig";
import SectionHeading from "../ui/SectionHeading";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative rounded-t-[2.5rem] bg-ink pt-24 sm:rounded-t-[3.5rem] sm:pt-32"
      aria-label="Featured projects"
    >
      {/* faint grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,232,213,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(242,232,213,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, black 0%, transparent 75%)",
        }}
      />

      <div className="container-site relative">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          tone="dark"
          className="mb-20"
        />
      </div>

      {/* sticky stacking cards */}
      <div className="container-site relative flex flex-col gap-0 pb-32 sm:pb-40">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.72"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.82, 1]);

  return (
    <motion.article
      ref={ref}
      style={{
        scale,
        opacity,
        "--card-top": `calc(92px + ${index * 16}px)`,
      }}
      className="project-card relative mb-6 rounded-4xl border border-mist/10 bg-soft-gradient p-6 shadow-2xl shadow-black/50 sm:mb-8 sm:p-10 md:sticky md:top-[var(--card-top)] lg:p-12"
    >
      {/* wide card layout */}
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ── content ── */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-5">
            <span className="text-gradient font-black leading-none">
              <span className="block text-[clamp(3.5rem,7vw,6rem)]">
                {project.id}
              </span>
            </span>
            <span className="inline-flex items-center rounded-full border border-steel-500/30 bg-steel-500/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-mist/80">
              {project.category}
            </span>
          </div>

          <h3 className="project-title text-3xl uppercase leading-tight text-mist sm:text-4xl lg:text-[2.75rem]">
            {project.title}
          </h3>

          <p className="max-w-xl text-sm font-light leading-relaxed text-mist/65 sm:text-base">
            {project.description}
          </p>

          {/* feature chips */}
          <ul className="flex max-w-xl flex-wrap gap-2.5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="inline-flex items-center gap-2 rounded-full border border-mist/10 bg-mist/[0.03] px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-mist/70"
              >
                <Check size={12} className="shrink-0 text-steel-500" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* ── preview ── */}
        <div className="group/preview relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-[3rem] bg-steel-400/15 opacity-0 blur-2xl transition-opacity duration-700 group-hover/preview:opacity-100"
          />
          <div className="relative overflow-hidden rounded-3xl border border-mist/10 shadow-xl shadow-black/40">
            <div className="aspect-[800/520] w-full overflow-hidden bg-ink">
              <img
                src={project.image}
                alt={project.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover brightness-[0.86] saturate-[0.9] transition duration-700 ease-out group-hover/preview:scale-[1.04] group-hover/preview:brightness-100 group-hover/preview:saturate-100"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-mist/10"
            />
            {/* hover shine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-mist/0 to-mist/10 opacity-0 transition-opacity duration-700 group-hover/preview:opacity-100"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}