(function () {
  if (window.__evleFocus) return;
  window.__evleFocus = true;

  function rootNode() {
    return document.querySelector("main") || document.body;
  }

  function clearFocus(root) {
    document.body.classList.remove("evle-section-focus");
    var main = document.querySelector("main");
    if (main) main.hidden = false;
    Array.prototype.forEach.call(root.children, function (child) {
      child.hidden = false;
    });
    document.querySelectorAll("section, .hero, footer").forEach(function (node) {
      if (node.getAttribute("data-evle-focus-hide") === "1") {
        node.hidden = false;
        node.removeAttribute("data-evle-focus-hide");
      }
    });
  }

  function apply() {
    var root = rootNode();
    var hash = location.hash;
    if (!hash || hash === "#" || hash === "#contenu") {
      clearFocus(root);
      return;
    }
    var target = document.getElementById(hash.slice(1));
    if (!target) {
      clearFocus(root);
      return;
    }
    document.body.classList.add("evle-section-focus");
    var main = document.querySelector("main");
    document.querySelectorAll("footer").forEach(function (footer) {
      var showFooter = Boolean(target.closest("footer") === footer);
      footer.hidden = !showFooter;
      if (!showFooter) footer.setAttribute("data-evle-focus-hide", "1");
      else footer.removeAttribute("data-evle-focus-hide");
    });
    if (target.closest("footer")) {
      if (main) main.hidden = true;
      window.scrollTo(0, 0);
      return;
    }
    if (main) main.hidden = false;
    var section = target.closest("section") || target;
    document.querySelectorAll("main section, body > section, main .hero").forEach(function (node) {
      var show = node === section || node.contains(target);
      node.hidden = !show;
      if (!show) node.setAttribute("data-evle-focus-hide", "1");
      else node.removeAttribute("data-evle-focus-hide");
    });
    Array.prototype.forEach.call(root.children, function (child) {
      var show = child === section || child.contains(target);
      child.hidden = !show;
    });
    window.scrollTo(0, 0);
  }

  function loadFocusStyle() {
    if (document.getElementById("evle-focus-css")) return;
    var style = document.createElement("style");
    style.id = "evle-focus-css";
    style.textContent =
      "body.evle-section-focus main{padding-top:12px}" +
      "body.evle-section-focus [hidden]{display:none!important}" +
      "@media (max-width:1024px){body.evle-section-focus{padding-top:66px}}";
    document.head.appendChild(style);
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    var href = link.getAttribute("href") || "";
    if (href.charAt(0) !== "#" || href === "#" || href === "#contenu") return;
    window.setTimeout(apply, 0);
  });
  window.addEventListener("hashchange", apply);
  window.addEventListener("popstate", apply);

  function start() {
    loadFocusStyle();
    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
