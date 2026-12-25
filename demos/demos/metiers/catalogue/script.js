(function () {
  var filtre = "tous";
  var compare = [];
  var sortie = document.getElementById("compare-resultat");

  function appliquer() {
    document.querySelectorAll(".fiche").forEach(function (fiche) {
      var ok = filtre === "tous" || fiche.getAttribute("data-cat") === filtre;
      fiche.hidden = !ok;
    });
  }

  document.querySelectorAll("[data-filtre]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-filtre]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      filtre = btn.getAttribute("data-filtre");
      appliquer();
    });
  });

  document.querySelectorAll(".fiche").forEach(function (fiche) {
    fiche.addEventListener("click", function () {
      var nom = fiche.getAttribute("data-nom");
      var index = compare.indexOf(nom);
      if (index === -1) {
        if (compare.length === 2) {
          var ancien = compare.shift();
          document.querySelector('.fiche[data-nom="' + ancien + '"]').classList.remove("actif");
        }
        compare.push(nom);
        fiche.classList.add("actif");
      } else {
        compare.splice(index, 1);
        fiche.classList.remove("actif");
      }
      sortie.textContent = compare.length === 2
        ? "Comparaison : " + compare[0] + " et " + compare[1] + ". Appelez pour un renseignement."
        : "Touchez deux fiches pour les comparer.";
    });
  });

  var form = document.getElementById("formulaire-devis");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-ok").hidden = false;
    });
  }
})();
