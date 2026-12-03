import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Instagram,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { profile, contactCards, socialLinks } from "../../config/siteConfig";
import SectionHeading from "../ui/SectionHeading";
import Magnetic from "../ui/Magnetic";
import WhatsAppIcon from "../ui/WhatsAppIcon";

const iconMap = {
  mail: Mail,
  phone: Phone,
  whatsapp: WhatsAppIcon,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

const detailIds = ["email", "phone", "whatsapp"];
const socialIds = ["linkedin", "github", "instagram"];

const ease = [0.22, 1, 0.36, 1];

export default function Contact() {
  const details = contactCards.filter((c) => detailIds.includes(c.id));
  const socials = contactCards.filter((c) => socialIds.includes(c.id));

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink py-28 sm:py-36"
      aria-label="Contact"
    >
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[70rem] -translate-x-1/2 rounded-full bg-steel-400/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-steel-500/10 blur-[100px]"
      />

      <div className="container-site relative">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Connect"
          tone="dark"
          className="mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
          className="mx-auto mb-16 max-w-2xl text-center text-sm font-light leading-relaxed text-mist/65 sm:text-base"
        >
          Have an idea, a project, or just want to connect? Feel free to reach
          out. I&apos;m always interested in technology, cybersecurity, and new
          opportunities to learn and collaborate.
        </motion.p>

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* ── Contact details ─────────────────────────────── */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="mb-6 text-[11px] font-bold uppercase text-mist/55"
            >
              My Contact Details
            </motion.h3>

            <div className="flex flex-col gap-4">
              {details.map((card, i) => {
                const Icon = iconMap[card.icon] || Mail;
                const iconTint =
                  card.id === "email"
                    ? "text-ember-light"
                    : card.id === "whatsapp"
                      ? "text-sage-light"
                      : "text-gold-light";
                const isExternal = card.href.startsWith("http");
                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                    whileHover={{ y: -3 }}
                  >
                    <a
                      href={card.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={`${card.label}: ${card.value}`}
                      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-mist/10 bg-mist/[0.02] px-5 py-4 text-mist transition-colors duration-300 hover:border-steel-500/40 sm:px-6 sm:py-5"
                    >
                      {/* hover fill */}
                      <span className="absolute inset-0 -translate-x-full bg-gradient-primary opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                      <span
                        className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist/5 transition-colors duration-300 group-hover:bg-ink/10 group-hover:text-ink ${iconTint}`}
                      >
                        <Icon size={19} />
                      </span>
                      <span className="relative z-10 flex min-w-0 flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-mist/60 transition-colors duration-300 group-hover:text-ink">
                          {card.label}
                        </span>
                        <span className="truncate text-sm font-medium transition-colors duration-300 group-hover:text-ink sm:text-base">
                          {card.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="relative z-10 ml-auto shrink-0 text-mist/55 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
                      />
                    </a>
                  </motion.div>
                );
              })}
            </div>

            {/* quick CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: 0.25 }}
              className="mt-8 rounded-2xl border border-mist/10 bg-soft-gradient p-6"
            >
              <p className="mb-4 text-sm font-light leading-relaxed text-mist/60">
                Prefer email? Send a message directly and I&apos;ll get back to
                you as soon as I can.
              </p>
              <Magnetic strength={0.2}>
                <a
                  href={socialLinks.mailto}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-mist px-7 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                >
                  <Send size={14} />
                  Write to Me
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* ── Social profiles ─────────────────────────────── */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="mb-6 text-[11px] font-bold uppercase text-mist/55"
            >
              My Social Profiles
            </motion.h3>

            <div className="flex flex-col gap-4">
              {socials.map((card, i) => {
                const Icon = iconMap[card.icon] || Linkedin;
                return (
                  <motion.a
                    key={card.id}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${card.label}: ${card.value}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-mist/10 bg-mist/[0.02] px-5 py-4 transition-colors duration-300 hover:border-steel-500/40 sm:px-6 sm:py-5"
                  >
                    {/* hover fill */}
                    <span className="absolute inset-0 -translate-x-full bg-gradient-primary opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist/5 text-steel-500 transition-colors duration-300 group-hover:bg-ink/10 group-hover:text-ink">
                      <Icon size={19} />
                    </span>
                    <span className="relative z-10 flex min-w-0 flex-col">
                      <span className="text-sm font-semibold text-mist transition-colors duration-300 group-hover:text-ink">
                        {card.label}
                      </span>
                      <span className="truncate text-xs font-light text-mist/60 transition-colors duration-300 group-hover:text-ink">
                        {card.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="relative z-10 ml-auto shrink-0 text-mist/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* contact card summary */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: 0.35 }}
              className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-mist/10 px-6 py-8 text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary text-ink">
                <Mail size={20} />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mist/55">
                {profile.name}
              </p>
              <a
                href={socialLinks.mailto}
                className="inline-block py-1 text-sm font-medium text-mist/80 underline decoration-mist/20 underline-offset-4 transition-colors hover:text-mist hover:decoration-mist/60"
              >
                {profile.email}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
