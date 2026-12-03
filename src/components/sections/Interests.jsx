import { motion } from "framer-motion";
import { interests } from "../../config/siteConfig";
import SectionHeading from "../ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1];

/* One warm accent per topic so the list never reads as flat white. */
const accents = [
  {
    title: "text-ember-light",
    number: "linear-gradient(180deg, #E8793F 0%, #9C3A10 100%)",
    arrow: "group-hover:border-ember group-hover:bg-ember group-hover:text-ink",
  },
  {
    title: "text-sage-light",
    number: "linear-gradient(180deg, #A9B18A 0%, #5F6E43 100%)",
    arrow: "group-hover:border-sage group-hover:bg-sage group-hover:text-ink",
  },
  {
    title: "text-gold-light",
    number: "linear-gradient(180deg, #E9C07C 0%, #A87B31 100%)",
    arrow: "group-hover:border-gold group-hover:bg-gold group-hover:text-ink",
  },
  {
    title: "text-clay-light",
    number: "linear-gradient(180deg, #E0A084 0%, #9A5638 100%)",
    arrow: "group-hover:border-clay group-hover:bg-clay group-hover:text-ink",
  },
  {
    title: "text-mist",
    number: "linear-gradient(180deg, #F2E8D5 0%, #8A7862 100%)",
    arrow: "group-hover:border-mist group-hover:bg-mist group-hover:text-ink",
  },
];

export default function Interests() {
  return (
    <section
      id="interests"
      className="relative rounded-t-[2.5rem] bg-ink text-mist sm:rounded-t-[3.5rem]"
      aria-label="Areas of interest"
    >
      <div className="container-site py-24 sm:py-32">
        <SectionHeading
          eyebrow="What Drives Me"
          title="Areas of Interest"
          tone="dark"
          className="mb-16"
        />

        <ol className="flex flex-col">
          {interests.map((item, i) => {
            const accent = accents[i % accents.length];
            return (
            <motion.li
              key={item.number}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.06 }}
              className={`group flex flex-col gap-4 border-mist/10 py-8 sm:flex-row sm:items-center sm:gap-12 sm:py-10 ${
                i === interests.length - 1 ? "" : "border-b"
              }`}
            >
              {/* oversized number */}
              <span className="select-none font-black leading-none transition-transform duration-500 group-hover:translate-x-2 sm:w-40">
                <span
                  className="block bg-clip-text text-[clamp(3rem,7vw,5.5rem)] text-transparent"
                  style={{ backgroundImage: accent.number }}
                >
                  {item.number}
                </span>
              </span>

              {/* title + description */}
              <div className="flex-1 sm:max-w-xl">
                <h3
                  className={`text-2xl font-bold uppercase transition-colors duration-300 sm:text-3xl ${accent.title}`}
                >
                  {item.title}
                </h3>
              </div>

              <p className="flex-1 text-sm font-light leading-relaxed text-mist/55 sm:text-[15px] sm:text-right">
                {item.description}
              </p>

              {/* arrow accent */}
              <span
                aria-hidden="true"
                className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mist/10 text-mist/55 transition-all duration-500 group-hover:rotate-45 lg:flex ${accent.arrow}`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </span>
            </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
