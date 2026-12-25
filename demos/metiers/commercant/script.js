(function () {
  var format = document.getElementById("format");
  var quantite = document.getElementById("quantite");
  var usage = document.getElementById("usage");
  var sortie = document.getElementById("config-resultat");
  var filtreProduits = false;
  function maj() {
    sortie.textContent = "Demande préparée : " + format.value + ", " + quantite.value + " exemplaires, pour " + usage.value + ". Appelez pour le devis.";
    if (!filtreProduits) return;
    var choisi = format.value;
    document.querySelectorAll("#produits .carte").forEach(function (carte) {
      var titre = ((carte.querySelector("h3") || {}).textContent || "").toLowerCase();
      var ok = true;
      if (choisi.indexOf("Affiche") !== -1) ok = titre.indexOf("grand format") !== -1;
      if (choisi.indexOf("Brochure") !== -1) ok = titre.indexOf("brochure") !== -1;
      if (choisi.indexOf("Flyer") !== -1 || choisi.indexOf("Carte") !== -1) ok = titre.indexOf("couleur") !== -1;
      carte.hidden = !ok;
    });
  }
  [format, quantite, usage].forEach(function (champ) {
    champ.addEventListener("input", maj);
    champ.addEventListener("change", function () {
      if (champ === format) filtreProduits = true;
      maj();
    });
  });
  maj();

  var form = document.getElementById("formulaire-devis");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-ok").hidden = false;
    });
  }
})();
