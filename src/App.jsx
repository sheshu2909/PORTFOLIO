import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Showcase from "./components/sections/Showcase";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Interests from "./components/sections/Interests";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";

export default function App() {
  useEffect(() => {
    // If the page is opened with a hash, wait for React to render before scrolling.
    const hash = window.location.hash;
    if (hash.length > 1) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "auto", block: "start" });
        });
      }
    }
  }, []);

  useEffect(() => {
    // Smooth-scroll handler for same-page anchors (works even if URL hash is set).
    const handleAnchor = (e) => {
      if (!(e.target instanceof Element)) return;
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      // Links that already handled their own click (navbar, logo) must not
      // trigger a second scroll.
      if (e.defaultPrevented) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (href === "#main-content") {
        el.focus({ preventScroll: true });
      } else {
        history.replaceState(null, "", href);
      }
    };
    document.addEventListener("click", handleAnchor);
    return () => document.removeEventListener("click", handleAnchor);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-ink font-sans text-mist">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Showcase />
          <About />
          <Skills />
          <Interests />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
