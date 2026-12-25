(function () {
  if (window.__evleProjetChrome) return;
  window.__evleProjetChrome = true;

  var phone = "07 46 19 64 09";
  var tel = "tel:+33746196409";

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

  function enhanceChrome() {
    var chrome = document.querySelector(".projet-chrome");
    if (!chrome || chrome.getAttribute("data-evle") === "1") return;
    chrome.setAttribute("data-evle", "1");
    var label = (chrome.querySelector("span") && chrome.querySelector("span").textContent) || "Projet de formation";
    chrome.innerHTML = "";
    chrome.appendChild(makeReturnLink("projet-chrome-retour"));
    chrome.appendChild(makeHomeLink("projet-chrome-accueil"));
    var marque = document.createElement("a");
    marque.className = "projet-chrome-marque";
    marque.href = "/";
    marque.textContent = "EVLE-Création";
    var projets = document.createElement("a");
    projets.href = "/#projets";
    projets.textContent = "Mes 12 projets";
    var span = document.createElement("span");
    span.textContent = label;
    var call = document.createElement("a");
    call.className = "projet-chrome-tel";
    call.href = tel;
    call.textContent = phone;
    chrome.appendChild(marque);
    chrome.appendChild(projets);
    chrome.appendChild(span);
    chrome.appendChild(call);
  }

  function addMobileBar() {
    if (document.querySelector(".projet-mobile-bar")) return;
    var bar = document.createElement("div");
    bar.className = "projet-mobile-bar";
    var marque = document.createElement("a");
    marque.className = "projet-mobile-marque";
    marque.href = "/";
    marque.textContent = "EVLE-Création";
    var call = document.createElement("a");
    call.className = "projet-mobile-tel";
    call.href = tel;
    call.textContent = phone;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "projet-menu-btn";
    button.setAttribute("aria-label", "Ouvrir le menu");
    button.setAttribute("aria-expanded", "false");
    button.textContent = "☰";
    var panel = document.createElement("nav");
    panel.className = "projet-menu-panel";
    panel.setAttribute("aria-label", "Menu");
    var items = [
      ["Retour", "/"],
      ["Accueil", "/"],
      ["Mes 12 projets", "/#projets"],
    ];
    var seen = { "Retour|/": true, "Accueil|/": true, "Mes 12 projets|/#projets": true };
    document.querySelectorAll("header a[href], .top-header a[href], nav a[href]").forEach(function (anchor) {
      if (anchor.closest(".projet-chrome, .projet-mobile-bar, .projet-menu-panel")) return;
      var href = anchor.getAttribute("href") || "";
      var label = (anchor.textContent || "").replace(/\s+/g, " ").trim();
      if (!href || href === "#" || href.indexOf("javascript:") === 0) return;
      if (!label && anchor.querySelector("i, img, svg")) label = "Retour";
      if (!label || /^(retour|accueil)$/i.test(label)) return;
      var key = label + "|" + href;
      if (seen[key]) return;
      seen[key] = true;
      items.push([label, href]);
    });
    items.push(["Tarifs", "/tarifs"]);
    items.push(["Appeler " + phone, tel]);
    items.forEach(function (item, index) {
      var link = document.createElement("a");
      link.href = item[1];
      link.textContent = item[0];
      if (index === 0) bindHistoryBack(link);
      panel.appendChild(link);
    });
    button.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
    bar.appendChild(marque);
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

  function addMaquetteBanner() {
    if (document.querySelector(".projet-maquette")) return;
    var banner = document.createElement("p");
    banner.className = "projet-maquette";
    banner.setAttribute("role", "note");
    banner.textContent = "Maquette de formation. Ce n’est pas un site client livré.";
    var chrome = document.querySelector(".projet-chrome");
    if (chrome && chrome.parentNode) chrome.parentNode.insertBefore(banner, chrome.nextSibling);
    else document.body.insertBefore(banner, document.body.firstChild);
  }

  function formNoteText(form) {
    if (form.querySelector('input[type="password"]') || form.getAttribute("name") === "loginform") {
      return "Connexion fictive de la maquette. Elle n’envoie aucune demande à EVLE-Création.";
    }
    if (form.id === "image-form") {
      return "Formulaire fictif. Aucun fichier n’est envoyé à un client ni à EVLE-Création.";
    }
    if (form.classList.contains("formulaire-recherche")) {
      return "Recherche fictive. Elle n’envoie aucune demande.";
    }
    if (form.classList.contains("restaurant-page__form")) {
      return "Choix fictif. Aucune commande n’est envoyée.";
    }
    return "Formulaire fictif. Il n’envoie aucune demande.";
  }

  function isDemoInteractionForm(form) {
    return Boolean(
      form.querySelector('input[type="password"]') ||
        form.getAttribute("name") === "loginform" ||
        form.id === "image-form"
    );
  }

  function annotateForms() {
    document.querySelectorAll("form").forEach(function (form) {
      if (form.getAttribute("data-evle-note") === "1") return;
      form.setAttribute("data-evle-note", "1");
      var note = document.createElement("p");
      note.className = "projet-form-note";
      note.setAttribute("role", "note");
      note.textContent = formNoteText(form);
      form.parentNode.insertBefore(note, form);
      if (!isDemoInteractionForm(form)) {
        form.addEventListener("submit", function (event) {
          event.preventDefault();
        });
      }
    });
  }

  function watchForms() {
    annotateForms();
    if (!document.getElementById("root") || typeof MutationObserver !== "function") return;
    var observer = new MutationObserver(function () {
      annotateForms();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window.setTimeout(function () {
      observer.disconnect();
      annotateForms();
    }, 6000);
  }

  function addEvleFooter() {
    if (document.querySelector(".evle-pied") || pageFooterExists()) return;
    var footer = document.createElement("footer");
    footer.className = "evle-pied";
    footer.innerHTML =
      "<p>EVLE-Création — plus d’appels, de devis et de ventes grâce à un site adapté au mobile et à tous les écrans</p>" +
      "<p><a href=\"/tarifs\">Voir le détail des tarifs</a> · <a href=\"mailto:williams@evle-dev.fr\">williams@evle-dev.fr</a></p>";
    document.body.appendChild(footer);
  }

  function loadSectionFocus() {
    if (window.__evleFocus || document.querySelector('script[src="/demos/focus.js"]')) return;
    var script = document.createElement("script");
    script.src = "/demos/focus.js";
    script.defer = true;
    document.head.appendChild(script);
  }

  function start() {
    enhanceChrome();
    addMaquetteBanner();
    addMobileBar();
    watchForms();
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
        annotateForms();
        addEvleFooter();
      }
    }, 50);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
