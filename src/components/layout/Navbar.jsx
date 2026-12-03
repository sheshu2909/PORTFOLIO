import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, Linkedin, Github, Instagram, Mail } from "lucide-react";
import { navLinks, profile, socialLinks } from "../../config/siteConfig";
import Magnetic from "../ui/Magnetic";
import WhatsAppIcon from "../ui/WhatsAppIcon";

const mobileSocials = [
  { label: "LinkedIn", href: socialLinks.linkedin, Icon: Linkedin },
  { label: "GitHub", href: socialLinks.github, Icon: Github },
  { label: "Instagram", href: socialLinks.instagram, Icon: Instagram },
  { label: "Email", href: socialLinks.mailto, Icon: Mail },
  { label: "WhatsApp", href: socialLinks.whatsapp, Icon: WhatsAppIcon },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const overlayRef = useRef(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (y) => setScrolled(y > 40));
  }, [scrollY]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu on Escape, trap focus inside it, and release the
  // scroll lock if the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => {
      overlayRef.current?.querySelector("a[href]")?.focus();
    }, 50);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const overlayNodes = overlayRef.current
        ? [...overlayRef.current.querySelectorAll("a[href], button:not([disabled])")].filter(
            (el) => el.getClientRects().length > 0
          )
        : [];
      if (!overlayNodes.length) return;

      const first = overlayNodes[0];
      const last = overlayNodes[overlayNodes.length - 1];
      const toggle = toggleRef.current;
      const current = document.activeElement;

      if (e.shiftKey) {
        if (current === first) {
          e.preventDefault();
          (toggle || last).focus();
        } else if (current === toggle) {
          e.preventDefault();
          last.focus();
        }
      } else if (current === last) {
        e.preventDefault();
        (toggle || first).focus();
      } else if (current === toggle) {
        e.preventDefault();
        first.focus();
      } else if (!overlayRef.current?.contains(current)) {
        e.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const handleLinkClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    // Wait for the scroll lock to be released before scrolling.
    window.setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    }, 60);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-mist/5 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          className="container-site flex h-16 items-center justify-between sm:h-20"
          aria-label="Primary"
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
              history.replaceState(null, "", "#top");
            }}
            className="group relative z-50 flex items-center gap-2"
            aria-label={`${profile.brandName} — back to top`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary font-extrabold text-ink transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              S
            </span>{" "}
            <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-mist sm:text-base sm:tracking-[0.14em]">
              {profile.brandName}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-6 lg:flex xl:gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="nav-link group relative inline-block py-1 text-xs font-semibold uppercase tracking-[0.28em] text-mist/80 transition-colors duration-300 hover:text-mist"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-primary transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
            <li>
              <Magnetic strength={0.3}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick("#contact");
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-lg shadow-black/30 transition-shadow duration-300 hover:shadow-black/50"
                >
                  Hire Me
                </a>
              </Magnetic>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-mist/10 text-mist lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={overlayRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink/95 px-10 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="nav-link font-fluid-sm text-3xl uppercase text-mist transition-colors duration-300 hover:text-mist sm:text-4xl"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick("#contact");
                  }}
                  className="mt-4 inline-flex items-center rounded-full bg-gradient-primary px-8 py-3 text-sm font-bold uppercase tracking-[0.2em] text-ink"
                >
                  Contact Me
                </a>
              </motion.li>
            </ul>

            {/* mobile socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="mt-14 flex items-center gap-3 border-t border-mist/10 pt-8"
            >
              {mobileSocials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  aria-label={label}
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-mist/10 text-mist/70 transition-colors hover:bg-steel-500 hover:text-ink"
                >
                  <Icon size={17} />
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
