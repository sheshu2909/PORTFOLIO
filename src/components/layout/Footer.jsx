import { motion } from "framer-motion";
import { ArrowUp, Linkedin, Github, Instagram, Mail } from "lucide-react";
import { navLinks, profile, socialLinks } from "../../config/siteConfig";
import WhatsAppIcon from "../ui/WhatsAppIcon";

const footerIcons = [
  { label: "LinkedIn", href: socialLinks.linkedin, Icon: Linkedin },
  { label: "GitHub", href: socialLinks.github, Icon: Github },
  { label: "Instagram", href: socialLinks.instagram, Icon: Instagram },
  { label: "Email", href: socialLinks.mailto, Icon: Mail },
  { label: "WhatsApp", href: socialLinks.whatsapp, Icon: WhatsAppIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-mist/5 bg-ink">
      {/* glow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-steel-500/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-steel-400/10 blur-[120px]"
      />

      <div className="container-site relative flex flex-col items-center gap-10 py-14 text-center">
        {/* Nav links */}
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link inline-block py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-mist/60 transition-colors duration-300 hover:text-mist"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social icons */}
        <div className="flex items-center gap-3">
          {footerIcons.map(({ label, href, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.08 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-mist/10 bg-ink-soft text-mist/70 transition-colors duration-300 hover:border-steel-500/60 hover:bg-steel-500 hover:text-ink"
            >
              <Icon size={17} />
            </motion.a>
          ))}
        </div>

        {/* Brand line */}
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-mist/80">
          Designed &amp; Developed by{" "}
          <span className="text-gradient font-bold">{profile.name}</span>
        </p>
        <p className="text-xs tracking-[0.2em] text-mist/60">
          © {year} {profile.name}. All rights reserved.
        </p>

        {/* Back to top */}
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whileHover={{ y: -4 }}
          className="mt-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary text-ink shadow-lg shadow-black/40"
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </motion.button>
      </div>
    </footer>
  );
}
