(function () {
  if (window.__evleSiteFooter) return;
  window.__evleSiteFooter = true;

  var CONSENT_KEY = "evle-analytics-consent";

  function readConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (error) {
      return null;
    }
  }

  function ensureCss() {
    if (document.querySelector('link[href="/evle-footer.css"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/evle-footer.css";
    document.head.appendChild(link);
  }

  function ensureConsentScript() {
    if (document.querySelector('script[src*="consent.js"]')) return;
    var script = document.createElement("script");
    script.src = "/consent.js?v=ads-gtag-20261231";
    script.defer = true;
    document.head.appendChild(script);
  }

  function hideOtherFooters() {
    document.querySelectorAll("footer").forEach(function (footer) {
      if (footer.classList.contains("evle-site-footer")) return;
      if (footer.closest("blockquote, figure")) return;
      if (footer.querySelector("form")) return;
      footer.hidden = true;
      footer.setAttribute("aria-hidden", "true");
    });
  }

  function cookieBanner() {
    var banner = document.getElementById("evle-cookie-banner");
    if (banner) return banner;
    banner = document.createElement("div");
    banner.id = "evle-cookie-banner";
    banner.className = "evle-cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "evle-cookie-title");
    banner.hidden = true;
    banner.innerHTML =
      "<strong id=\"evle-cookie-title\">Mesure d’audience</strong>" +
      "<p>Les cookies de mesure se chargent seulement avec votre accord. L’appel et le devis restent disponibles. <a href=\"/confidentialite/\">Confidentialité</a></p>" +
      "<div class=\"evle-cookie-banner-actions\">" +
      "<button type=\"button\" data-evle-consent=\"granted\">Accepter</button>" +
      "<button type=\"button\" data-evle-consent=\"denied\">Refuser</button>" +
      "</div>";
    banner.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-evle-consent]");
      if (!button) return;
      var value = button.getAttribute("data-evle-consent");
      if (value === "granted" && window.evleGrantAnalyticsConsent) window.evleGrantAnalyticsConsent();
      if (value === "denied" && window.evleDenyAnalyticsConsent) window.evleDenyAnalyticsConsent();
      try {
        localStorage.setItem(CONSENT_KEY, value);
      } catch (error) {}
      banner.hidden = true;
    });
    document.body.appendChild(banner);
    return banner;
  }

  function openCookies() {
    if (document.querySelector(".cookie-banner")) {
      window.dispatchEvent(new Event("evle-open-consent"));
      return;
    }
    cookieBanner().hidden = false;
  }

  function mountFooter() {
    if (document.querySelector("footer.site-footer") && document.getElementById("root")) return;
    hideOtherFooters();
    if (document.querySelector(".evle-site-footer")) return;

    var year = new Date().getFullYear();
    var footer = document.createElement("footer");
    footer.className = "site-footer evle-pied evle-site-footer";
    footer.innerHTML =
      '<div class="evle-site-footer-inner">' +
      '<div class="evle-site-footer-grid">' +
      "<div>" +
      '<p class="evle-site-footer-name">EVLE-Création</p>' +
      '<nav class="evle-site-footer-nav" aria-label="Liens du pied de page">' +
      '<a href="/creation-de-site-internet-la-charite-sur-loire/">Site dans la Nièvre</a>' +
      '<a href="/tarifs/">Voir le détail des tarifs</a>' +
      '<a href="/avis/">Avis clients et coordonnées</a>' +
      '<a href="/questions/">Questions fréquentes</a>' +
      '<a href="/confidentialite/">Confidentialité</a>' +
      '<a href="/mentions-legales/">Mentions légales</a>' +
      '<button type="button" class="evle-site-footer-cookies">Cookies</button>' +
      "</nav>" +
      "</div>" +
      '<div class="evle-site-footer-contact">' +
      '<p><a href="mailto:williams@evle-dev.fr">williams@evle-dev.fr</a></p>' +
      '<p><a href="https://evle-dev.fr/">evle-dev.fr</a></p>' +
      "<p>Ouvert 24h/24, tous les jours.</p>" +
      '<p class="evle-site-footer-maps"><a href="https://maps.google.com/maps?cid=7825251210524493275">Fiche Google de contact</a></p>' +
      "</div>" +
      "</div>" +
      '<div class="evle-site-footer-bottom">' +
      '<p class="evle-site-footer-copy">© ' +
      year +
      ' <a href="/">EVLE-Création</a>. Tous droits réservés.</p>' +
      '<div class="evle-site-footer-socials">' +
      '<a href="https://github.com/KOUAMLAN" target="_blank" rel="noopener noreferrer" aria-label="Visiter mon profil GitHub"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg></a>' +
      '<a href="https://www.linkedin.com/in/kouamlan-williams-evle-a107ab180" target="_blank" rel="noopener noreferrer" aria-label="Visiter mon profil LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>' +
      '<a href="mailto:williams@evle-dev.fr" aria-label="Visiter mon profil Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></a>' +
      "</div>" +
      "</div>" +
      "</div>";

    footer.querySelector(".evle-site-footer-cookies").addEventListener("click", openCookies);
    document.body.appendChild(footer);

    if (!document.getElementById("root")) {
      ensureConsentScript();
      var consent = readConsent();
      if (consent !== "granted" && consent !== "denied") cookieBanner().hidden = false;
    }
  }

  window.evleMountSiteFooter = mountFooter;

  function start() {
    ensureCss();
    mountFooter();
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
