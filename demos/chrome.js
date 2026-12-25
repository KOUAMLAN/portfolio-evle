(function () {
  if (window.__evleDemoChrome) return;
  window.__evleDemoChrome = true;

  var phone = "07 46 19 64 09";
  var tel = "tel:+33746196409";
  var email = "williams@evle-dev.fr";

  function injectStyles() {
    if (document.getElementById("evle-demo-chrome-css")) return;
    var style = document.createElement("style");
    style.id = "evle-demo-chrome-css";
    style.textContent =
      ".demo-menu-btn{display:none}" +
      ".demo-menu-panel{display:none}" +
      ".demo-mobile-bar{display:none}" +
      "html,body{padding-bottom:0;margin-bottom:0}" +
      "body:has(.demo-retour),body:has(.demo-mobile-bar){flex-direction:column;align-items:stretch}" +
      ".evle-pied{background:#1a1a1a;color:#fff;padding:32px 20px 40px;margin:32px 0 0;width:100%;max-width:none;box-sizing:border-box;font:400 15px/1.55 Arial,Helvetica,sans-serif}" +
      ".loader{pointer-events:none}" +
      ".evle-pied p{margin:0 0 12px;color:#e5e7eb}" +
      ".evle-pied a{color:#fff;font-weight:700}" +
      "@media (max-width:1024px){" +
      "body{padding-top:58px}" +
      "html body .demo-retour,html body .site-header,html body header.top-header,html body .top-header,html body header.header,html body .header,html body header nav,html body header .tel-lien,html body .conteneur-principal>header,html body .container>header:has(nav),html body header:has(nav){display:none!important}" +
      ".demo-mobile-bar{display:flex;position:fixed;top:0;left:0;right:0;z-index:10050;align-items:center;justify-content:flex-end;gap:6px;padding:8px 10px;background:rgba(255,255,255,.96);box-shadow:0 1px 0 rgba(0,0,0,.08)}" +
      ".demo-mobile-retour,.demo-mobile-accueil,.demo-retour-lien{display:inline-flex;align-items:center;justify-content:center;padding:8px 10px;border-radius:999px;border:1px solid #7451FC;background:#fff;color:#7451FC!important;text-decoration:none!important;font:700 13px/1.2 Arial,sans-serif;white-space:nowrap}" +
      ".demo-retour{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
      ".demo-mobile-marque{margin-right:auto;flex:1 1 auto;min-width:0;max-width:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#1a1a1a!important;text-decoration:none!important;font:800 13px/1.2 Arial,sans-serif}" +
      ".demo-mobile-tel{margin-left:0;display:inline-flex;align-items:center;justify-content:center;padding:10px 12px;border-radius:999px;background:#1a1a1a;color:#fff!important;text-decoration:none;font:700 13px/1.2 Arial,sans-serif;white-space:nowrap}" +
      ".demo-menu-btn{display:flex;position:relative;top:auto;right:auto;left:auto;z-index:10051;align-items:center;justify-content:center;width:44px;height:44px;min-width:44px;border:1px solid #e5e7eb;border-radius:999px;background:#fff;color:#1a1a1a;font:700 22px/1 Arial,sans-serif;box-shadow:0 8px 20px rgba(0,0,0,.16)}" +
      ".demo-menu-panel{position:fixed;top:62px;left:12px;right:12px;z-index:10050;background:#fff;border:1px solid #ececec;border-radius:16px;box-shadow:0 18px 40px rgba(0,0,0,.18);padding:8px;max-height:min(70vh,28rem);overflow:auto}" +
      ".demo-menu-panel.is-open{display:block}" +
      ".demo-menu-panel a{display:block;padding:12px 14px;color:#1a1a1a;text-decoration:none;font:600 16px/1.3 Arial,sans-serif;border-radius:10px}" +
      ".demo-menu-voile{position:fixed;inset:0;z-index:10040;background:rgba(0,0,0,.28)}" +
      "}";
    document.head.appendChild(style);
  }

  function demoBackHref() {
    var path = location.pathname.replace(/\\/g, "/");
    if (/\/demos\/?(index\.html)?$/.test(path)) return "/";
    var metierHome = path.match(/^(.*\/demos\/metiers\/[^/]+\/)/);
    if (metierHome && path !== metierHome[1] && path !== metierHome[1] + "index.html") {
      return metierHome[1] + "index.html";
    }
    if (/\/demos\/(nina|ohmyfood)\//.test(path) && !/\/demos\/(nina|ohmyfood)\/?(index\.html)?$/.test(path)) {
      return path.replace(/\/restaurants\/[^/]+$/, "/index.html").replace(/\/public\/restaurants\/[^/]+$/, "/public/index.html");
    }
    return "/demos/index.html";
  }

  function collectLinks() {
    var items = [];
    var seen = {};
    function add(label, href) {
      if (!label || !href) return;
      var key = label + "|" + href;
      if (seen[key]) return;
      seen[key] = true;
      items.push({ label: label, href: href });
    }
    add("Retour", demoBackHref());
    add("Accueil", "/");
    document.querySelectorAll("header a[href], .site-header a[href], nav a[href], .nav a[href]").forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var label = (link.textContent || "").replace(/\s+/g, " ").trim();
      if (link.closest(".demo-retour, .demo-mobile-bar, #demo-menu-panel")) return;
      if (!href || href === "#" || href.indexOf("javascript:") === 0) return;
      if (!label && link.querySelector("i, img, svg")) label = "Retour";
      if (!label) return;
      if (/^(retour|accueil)$/i.test(label)) return;
      if (/retour à l['’]accueil/i.test(label)) return;
      if (/07\s*46\s*19\s*64\s*09/.test(label)) return;
      add(label, href);
    });
    add("Appeler " + phone, tel);
    add("Tarifs", "/tarifs");
    return items;
  }

  function closeMenu() {
    var panel = document.getElementById("demo-menu-panel");
    var button = document.querySelector(".demo-menu-btn");
    var voile = document.querySelector(".demo-menu-voile");
    if (panel) panel.classList.remove("is-open");
    if (button) button.setAttribute("aria-expanded", "false");
    if (voile) voile.remove();
  }

  function openMenu() {
    var panel = document.getElementById("demo-menu-panel");
    var button = document.querySelector(".demo-menu-btn");
    if (!panel || !button) return;
    panel.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    if (!document.querySelector(".demo-menu-voile")) {
      var voile = document.createElement("button");
      voile.type = "button";
      voile.className = "demo-menu-voile";
      voile.setAttribute("aria-label", "Fermer le menu");
      voile.addEventListener("click", closeMenu);
      document.body.appendChild(voile);
    }
  }

  function bindHistoryBack(link) {
    link.addEventListener("click", function (event) {
      try {
        var ref = document.referrer ? new URL(document.referrer) : null;
        if (ref && ref.origin === location.origin && window.history.length > 1) {
          event.preventDefault();
          history.back();
        }
      } catch (err) {}
    });
  }

  function makeReturnLink(className) {
    var back = document.createElement("a");
    back.className = className;
    back.href = "/";
    back.textContent = "Retour";
    bindHistoryBack(back);
    return back;
  }

  function makeHomeLink(className) {
    var home = document.createElement("a");
    home.className = className;
    home.href = "/";
    home.textContent = "Accueil";
    return home;
  }

  function addTopReturn() {
    if (document.querySelector(".demo-retour")) return;
    var wrap = document.createElement("nav");
    wrap.className = "demo-retour";
    wrap.setAttribute("aria-label", "Retour");
    wrap.appendChild(makeReturnLink("demo-retour-lien"));
    wrap.appendChild(makeHomeLink("demo-retour-lien demo-retour-accueil"));
    var header = document.querySelector(".site-header, header");
    if (header) header.insertBefore(wrap, header.firstChild);
    else document.body.insertBefore(wrap, document.body.firstChild);
  }

  function addMobileMenu() {
    if (document.querySelector(".demo-menu-btn")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "demo-menu-btn";
    button.setAttribute("aria-label", "Ouvrir le menu");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "demo-menu-panel");
    button.textContent = "☰";
    var panel = document.createElement("nav");
    panel.id = "demo-menu-panel";
    panel.className = "demo-menu-panel";
    panel.setAttribute("aria-label", "Menu de navigation");
    collectLinks().forEach(function (item) {
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      link.addEventListener("click", closeMenu);
      panel.appendChild(link);
    });
    button.addEventListener("click", function () {
      if (panel.classList.contains("is-open")) closeMenu();
      else openMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    var bar = document.createElement("div");
    bar.className = "demo-mobile-bar";
    var marque = document.querySelector(".marque, header h1, .header__logo-txt, .name");
    var brand = document.createElement("a");
    brand.className = "demo-mobile-marque";
    brand.href = (marque && marque.getAttribute("href")) || location.pathname;
    brand.textContent = ((marque && (marque.textContent || "").replace(/\s+/g, " ").trim()) || (document.title || "EVLE").split(" - ")[0].split("|")[0]).trim();
    var call = document.createElement("a");
    call.className = "demo-mobile-tel";
    call.href = tel;
    call.textContent = phone;
    bar.appendChild(brand);
    bar.appendChild(call);
    bar.appendChild(button);
    document.body.appendChild(bar);
    document.body.appendChild(panel);
  }

  function pageFooterExists() {
    return Array.prototype.some.call(document.querySelectorAll("footer"), function (footer) {
      if (footer.classList.contains("evle-pied")) return false;
      if (footer.closest("blockquote, figure")) return false;
      return !footer.hidden;
    });
  }

  function addEvleFooter() {
    if (document.querySelector(".evle-pied") || pageFooterExists()) return;
    var footer = document.createElement("footer");
    footer.className = "evle-pied";
    footer.innerHTML =
      "<p>EVLE-Création — plus d’appels, de devis et de ventes grâce à un site adapté au mobile et à tous les écrans</p>" +
      "<p><a href=\"/tarifs\">Voir le détail des tarifs</a> · <a href=\"mailto:" + email + "\">" + email + "</a></p>";
    document.body.appendChild(footer);
  }

  function loadSectionFocus() {
    if (window.__evleFocus || document.querySelector('script[src="/demos/focus.js"]')) return;
    var script = document.createElement("script");
    script.src = "/demos/focus.js";
    script.defer = true;
    document.head.appendChild(script);
  }

  function startChrome() {
    injectStyles();
    addTopReturn();
    addMobileMenu();
    loadSectionFocus();
    var root = document.getElementById("root");
    if (!root) {
      addEvleFooter();
      return;
    }
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (root.children.length > 0 || tries > 40) {
        clearInterval(timer);
        addEvleFooter();
      }
    }, 50);
  }

  if (document.body) startChrome();
  else document.addEventListener("DOMContentLoaded", startChrome);
})();
