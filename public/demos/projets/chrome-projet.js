(function () {
  if (window.__evleProjetChrome) return;
  window.__evleProjetChrome = true;

  var phone = "07 46 19 64 09";
  var tel = "tel:+33746196409";

  function enhanceChrome() {
    var chrome = document.querySelector(".projet-chrome");
    if (!chrome || chrome.getAttribute("data-evle") === "1") return;
    chrome.setAttribute("data-evle", "1");
    var label = (chrome.querySelector("span") && chrome.querySelector("span").textContent) || "Projet de formation";
    chrome.innerHTML = "";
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
    [
      ["Accueil", "/"],
      ["Mes 12 projets", "/#projets"],
      ["Tarifs", "/tarifs"],
      ["Appeler " + phone, tel],
    ].forEach(function (item) {
      var link = document.createElement("a");
      link.href = item[1];
      link.textContent = item[0];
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

  function start() {
    enhanceChrome();
    addMobileBar();
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
