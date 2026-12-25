(function () {
  var publicCible = "";
  var format = "";
  var sortie = document.getElementById("finder-resultat");
  var lien = document.getElementById("finder-lien");
  var cartes = {
    objet: "Formation Objets",
    lieu: "Formation Appartements",
    accueil: "Formation Hôtels et restaurants"
  };
  function filtrer() {
    var nom = cartes[publicCible];
    document.querySelectorAll(".formation-carte").forEach(function (carte) {
      var titre = carte.querySelector("h3");
      carte.hidden = Boolean(nom) && (!titre || titre.textContent !== nom);
    });
  }
  function maj() {
    if (!publicCible || !format) {
      sortie.textContent = "Répondez aux deux questions pour voir la formation conseillée.";
      filtrer();
      return;
    }
    var page = "./formation-objets.html";
    var nom = "Formation Objets";
    if (publicCible === "lieu") {
      page = "./formation-appartements.html";
      nom = "Formation Appartements";
    }
    if (publicCible === "accueil") {
      page = "./formation-hotels.html";
      nom = "Formation Hôtels et restaurants";
    }
    sortie.textContent = "Formation conseillée : " + nom + ", " + format + ". Dates et places : définies avec le formateur, selon le projet.";
    lien.href = page;
    lien.hidden = false;
    filtrer();
  }
  document.querySelectorAll("[data-public]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-public]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      publicCible = btn.getAttribute("data-public");
      maj();
    });
  });
  document.querySelectorAll("[data-format]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-format]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      format = btn.getAttribute("data-format");
      maj();
    });
  });
})();
