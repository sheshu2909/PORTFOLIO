import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Absolute SEO tags a static site cannot hardcode without knowing its domain:
 * canonical, og:url, og:image, twitter:image and a one-page sitemap.
 * They are only added when VITE_SITE_URL is set (e.g. in `.env` or the host's
 * build environment), so a build never ships a canonical URL pointing elsewhere.
 */
function siteMeta(siteUrl) {
  return {
    name: "site-meta",
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const tags = [
        `<link rel="canonical" href="${siteUrl}/" />`,
        `<meta property="og:url" content="${siteUrl}/" />`,
        `<meta property="og:image" content="${siteUrl}/og-image.jpg" />`,
        `<meta name="twitter:image" content="${siteUrl}/og-image.jpg" />`,
      ].join("\n    ");
      return html.replace("</head>", `    ${tags}\n  </head>`);
    },
    generateBundle() {
      if (!siteUrl) return;
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          `  <url><loc>${siteUrl}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>`,
          "</urlset>",
          "",
        ].join("\n"),
      });
    },
  };
}

// https://vitejs.dev/config
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = (env.VITE_SITE_URL || "").replace(/\/+$/, "");

  return {
    plugins: [react(), siteMeta(siteUrl)],
    server: {
      port: 5173,
      open: false,
    },
    build: {
      outDir: "dist",
      sourcemap: false,
    },
  };
});
