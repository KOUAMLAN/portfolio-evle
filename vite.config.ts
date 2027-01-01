import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { SERVICE_PAGES } from "./src/servicePages";
import { tarifsHrefForPath } from "./src/prices";
import { photosForPath } from "./src/pagePhotos";
import { PRIVACY_SECTIONS } from "./src/privacy";
import { MENTIONS_SECTIONS } from "./src/mentions";

function keepQuestionHtml(value: string) {
  return value.replace(/(\S+) \?/g, '<span class="keep-question-mark">$1&nbsp;?</span>');
}

const GOOGLE_ADS_ID = "AW-18078712899";
const GOOGLE_TAG_SNIPPET = `    <!-- Google tag (gtag.js) ${GOOGLE_ADS_ID}. Une seule balise Google Ads par page. Le fichier gtag/js part après accord cookies. -->
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
        wait_for_update: 500
      });
      gtag("js", new Date());
      gtag("config", "${GOOGLE_ADS_ID}");
    </script>
    <script src="/consent.js?v=ads-gtag-20261231" defer></script>
`;

function htmlFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...htmlFiles(full));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function injectGoogleTag(html: string) {
  if (!/<head[\s>]/i.test(html) || !/<html[\s>]/i.test(html)) return html;
  if (/http-equiv=["']refresh["']/i.test(html) || /location\.replace\(/.test(html)) return html;
  const adsScripts = html.match(/googletagmanager\.com\/(?:gtm|gtag\/js)\?id=AW-18078712899/g) || [];
  if (adsScripts.length > 1) {
    let kept = false;
    html = html.replace(
      /\s*<script async src="https:\/\/www\.googletagmanager\.com\/(?:gtm|gtag\/js)\?id=AW-18078712899"><\/script>/g,
      (match) => {
        if (kept) return "";
        kept = true;
        return match;
      }
    );
  }
  if (html.includes(`gtag("config", "${GOOGLE_ADS_ID}")`) || html.includes(`gtag('config', '${GOOGLE_ADS_ID}')`)) {
    return html;
  }
  return html.replace(/<head([^>]*)>/i, `<head$1>\n${GOOGLE_TAG_SNIPPET}`);
}

function googleTagPages(): Plugin {
  return {
    name: "google-tag-pages",
    closeBundle() {
      const distDir = path.resolve(rootDir, "dist");
      for (const file of htmlFiles(distDir)) {
        const current = fs.readFileSync(file, "utf8");
        const next = injectGoogleTag(current);
        if (next !== current) fs.writeFileSync(file, next);
      }
    },
  };
}

function servicePages(): Plugin {
  return {
    name: "service-pages",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (url === "/artisans" || url === "/artisans/" || url === "/artisans.html" || url === "/artisans/index.html") {
          res.statusCode = 301;
          res.setHeader("Location", "/creation-de-site-internet-pour-artisans/");
          res.end();
          return;
        }
        if (
          url === "/creation-de-site-internet-pour-commercants" ||
          url === "/creation-de-site-internet-pour-commercants/" ||
          url === "/creation-de-site-internet-pour-commercants.html" ||
          url === "/creation-de-site-internet-pour-commercants/index.html"
        ) {
          res.statusCode = 301;
          res.setHeader("Location", "/site-internet-commercant/");
          res.end();
          return;
        }
        const match = SERVICE_PAGES.some(
          (page) => url === page.path || url === `${page.path}/` || url === `${page.path}.html`
        );
        if (match) req.url = "/";
        if (url === "/message-envoye" || url === "/message-envoye/" || url === "/message-envoye.html") {
          req.url = "/";
        }
        if (url.startsWith("/demos/") && url.endsWith("/")) {
          const demoIndex = path.resolve(rootDir, "public", `.${url}index.html`);
          if (fs.existsSync(demoIndex)) req.url = `${url}index.html`;
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (url === "/artisans" || url === "/artisans/" || url === "/artisans.html" || url === "/artisans/index.html") {
          res.statusCode = 301;
          res.setHeader("Location", "/creation-de-site-internet-pour-artisans/");
          res.end();
          return;
        }
        if (
          url === "/creation-de-site-internet-pour-commercants" ||
          url === "/creation-de-site-internet-pour-commercants/" ||
          url === "/creation-de-site-internet-pour-commercants.html" ||
          url === "/creation-de-site-internet-pour-commercants/index.html"
        ) {
          res.statusCode = 301;
          res.setHeader("Location", "/site-internet-commercant/");
          res.end();
          return;
        }
        next();
      });
    },
    closeBundle() {
      const indexPath = path.resolve(rootDir, "dist/index.html");
      if (!fs.existsSync(indexPath)) return;
      let index = fs.readFileSync(indexPath, "utf8");
      const cssMatch = index.match(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/);
      if (cssMatch) {
        const css = fs.readFileSync(path.resolve(rootDir, "dist/assets", cssMatch[1]), "utf8");
        index = index.replace(cssMatch[0], `<style>${css}</style>`);
        fs.writeFileSync(indexPath, index);
      }
      for (const page of SERVICE_PAGES) {
        const sections =
          page.path === "/confidentialite"
            ? PRIVACY_SECTIONS
            : page.path === "/mentions-legales"
              ? MENTIONS_SECTIONS
              : page.sections || [];
        const html = index
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${page.description}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${page.title}" />`
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${page.description}" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${page.title}" />`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${page.description}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="https://evle-dev.fr${page.path}/" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="https://evle-dev.fr${page.path}/" />`
          )
          .replace(/<link\s+rel="preload"\s+as="image"[\s\S]*?\/>\s*/, "")
          .replace(/<img[\s\S]*?id="lcp-hero"[\s\S]*?\/>\s*/, "")
          .replace(/<div id="lcp-copy"[\s\S]*?<\/div>\s*/, "")
          .replace(
            /<div id="root"><\/div>/,
            `<div id="root"><main>${
              page.path === "/demos/page-de-commande"
                ? ""
                : `<p><a href="/">Retour à l’accueil</a></p>`
            }<h1>${keepQuestionHtml(page.heading)}</h1>${
              page.intro ? `<p>${keepQuestionHtml(page.intro)}</p>` : ""
            }${
              photosForPath(page.path)[0]
                ? `<p><img src="${photosForPath(page.path)[0].src}" alt="${photosForPath(page.path)[0].alt.replace(/"/g, "&quot;")}" width="800" height="450"></p>`
                : ""
            }${
              page.steps?.length
                ? `<h2>${keepQuestionHtml(page.stepsHeading || "Étapes jusqu’à la mise en ligne")}</h2><ol>${page.steps
                    .map((step) => `<li>${keepQuestionHtml(step)}</li>`)
                    .join("")}</ol>`
                : ""
            }${
              sections
                .map(
                  (section) =>
                    `<h2>${keepQuestionHtml(section.heading)}</h2>${section.text
                      .split("\n\n")
                      .map((paragraph) => `<p>${keepQuestionHtml(paragraph)}</p>`)
                      .join("")}`
                )
                .join("")
            }${page.points.length ? `<ul>${page.points.map((point) => `<li>${keepQuestionHtml(point)}</li>`).join("")}</ul>` : ""}${
              (page.closingSections || [])
                .map((section) =>
                  section.heading === "Parlons de votre projet"
                    ? `<h2>${keepQuestionHtml(section.heading)}</h2><p>${keepQuestionHtml(section.text)} <a href="mailto:williams@evle-dev.fr">williams@evle-dev.fr</a>.</p>`
                    : `<h2>${keepQuestionHtml(section.heading)}</h2><p>${keepQuestionHtml(section.text)}</p>`
                )
                .join("")
            }${
              page.offerPrice ? `<p>${page.offerTitle || "Offre"} : ${page.offerPrice}. ${page.delay || ""} ${page.delivered || ""} ${page.extra || ""} <a href="${tarifsHrefForPath(page.path)}">Voir le détail des tarifs</a></p>` : ""
            }<p>Contact EVLE-Création : téléphone 07 46 19 64 09, e-mail <a href="mailto:williams@evle-dev.fr">williams@evle-dev.fr</a>, site <a href="https://evle-dev.fr/">evle-dev.fr</a>.</p></main></div>`
          );
        const slug = page.path.slice(1);
        const folder = path.resolve(rootDir, "dist", slug);
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(path.join(folder, "index.html"), html);
        fs.writeFileSync(path.resolve(rootDir, "dist", `${slug}.html`), html);
      }
      const confirmationHtml = index
        .replace(/<title>[\s\S]*?<\/title>/, "<title>Message envoyé | EVLE-Création</title>")
        .replace(
          /<meta name="description" content="[^"]*"\s*\/?>/,
          `<meta name="description" content="Confirmation d’envoi d’une demande à EVLE-Création." />`
        )
        .replace(
          /<meta property="og:title" content="[^"]*"\s*\/?>/,
          `<meta property="og:title" content="Message envoyé | EVLE-Création" />`
        )
        .replace(
          /<meta property="og:description" content="[^"]*"\s*\/?>/,
          `<meta property="og:description" content="Confirmation d’envoi d’une demande à EVLE-Création." />`
        )
        .replace(
          /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:title" content="Message envoyé | EVLE-Création" />`
        )
        .replace(
          /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:description" content="Confirmation d’envoi d’une demande à EVLE-Création." />`
        )
        .replace(
          /<meta property="og:url" content="[^"]*"\s*\/?>/,
          `<meta property="og:url" content="https://evle-dev.fr/message-envoye/" />`
        )
        .replace(
          /<link rel="canonical" href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="https://evle-dev.fr/message-envoye/" />`
        )
        .replace(/<link\s+rel="preload"\s+as="image"[\s\S]*?\/>\s*/, "")
        .replace(/<img[\s\S]*?id="lcp-hero"[\s\S]*?\/>\s*/, "")
        .replace(/<div id="lcp-copy"[\s\S]*?<\/div>\s*/, "")
        .replace(
          /<div id="root"><\/div>/,
          `<div id="root"><main><p>EVLE-Création</p><h1>Votre demande de devis a bien été envoyée</h1><p>EVLE-Création a bien reçu votre demande. Votre message est enregistré et je vous répondrai dans les plus brefs délais. Pour un échange plus rapide, appelez directement le <a href="tel:+33746196409">07 46 19 64 09</a> ou écrivez à <a href="mailto:williams@evle-dev.fr">williams@evle-dev.fr</a>.</p></main></div>`
        )
        .replace("</title>", `</title>\n    <meta name="robots" content="noindex, follow" />`);
      const confirmationFolder = path.resolve(rootDir, "dist", "message-envoye");
      fs.mkdirSync(confirmationFolder, { recursive: true });
      fs.writeFileSync(path.join(confirmationFolder, "index.html"), confirmationHtml);
      fs.writeFileSync(path.resolve(rootDir, "dist", "message-envoye.html"), confirmationHtml);
      const merchantRedirectHtml = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <title>Création de site internet pour commerçants | EVLE-Création</title>
    <meta name="description" content="Création de site internet pour commerçants : site vitrine adapté au mobile. Site vitrine à partir de 500 € TTC." />
    <link rel="canonical" href="https://evle-dev.fr/site-internet-commercant/" />
    <meta http-equiv="refresh" content="0; url=https://evle-dev.fr/site-internet-commercant/" />
    <meta name="robots" content="noindex, follow" />
    <script>location.replace("/site-internet-commercant/");</script>
  </head>
  <body>
    <p><a href="/site-internet-commercant/">Création de site internet pour commerçants</a></p>
  </body>
</html>
`;
      const merchantRedirectFolder = path.resolve(rootDir, "dist", "creation-de-site-internet-pour-commercants");
      fs.mkdirSync(merchantRedirectFolder, { recursive: true });
      fs.writeFileSync(path.join(merchantRedirectFolder, "index.html"), merchantRedirectHtml);
      fs.writeFileSync(path.resolve(rootDir, "dist", "creation-de-site-internet-pour-commercants.html"), merchantRedirectHtml);
    },
  };
}

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), servicePages(), googleTagPages()],
  base: "/", // ← RETOUR À "/" pour evle-dev.fr (custom domain)
  resolve: {
    alias: [
      { find: "framer-motion", replacement: path.resolve(rootDir, "src/motion-shim.tsx") },
      { find: "react-dom/client", replacement: "preact/compat/client" },
      { find: "react-dom", replacement: "preact/compat" },
      { find: "react/jsx-runtime", replacement: "preact/jsx-runtime" },
      { find: "react/jsx-dev-runtime", replacement: "preact/jsx-dev-runtime" },
      { find: "react", replacement: "preact/compat" },
    ],
  },
  
  // Développement localhost (inchangé ✅)
  server: {
    port: 5173,
    open: true,  // ouvre auto le navigateur
    host: true   // permet localhost ET 127.0.0.1
  },

  // Build production (inchangé ✅)
  build: {
    outDir: "dist",
    sourcemap: false
  }
});