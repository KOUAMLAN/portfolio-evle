(function () {
  var format = document.getElementById("format");
  var quantite = document.getElementById("quantite");
  var usage = document.getElementById("usage");
  var sortie = document.getElementById("config-resultat");
  function maj() {
    sortie.textContent = "Demande préparée : " + format.value + ", " + quantite.value + " exemplaires, pour " + usage.value + ". Appelez pour le devis.";
  }
  [format, quantite, usage].forEach(function (champ) {
    champ.addEventListener("input", maj);
    champ.addEventListener("change", maj);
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
