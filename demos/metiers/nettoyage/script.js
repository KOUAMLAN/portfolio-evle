(function () {
  var type = document.getElementById("type-lieu");
  var surface = document.getElementById("surface");
  var sortie = document.getElementById("surface-resultat");
  function maj() {
    sortie.textContent = "Demande préparée : " + type.value + ", environ " + surface.value + " m². Le devis se confirme au téléphone. Aucun prix n’est affiché ici.";
  }
  function filtrerServices() {
    var choisi = type.value;
    document.querySelectorAll("#services .carte").forEach(function (carte) {
      var titre = ((carte.querySelector("h3") || {}).textContent || "").toLowerCase();
      var ok = true;
      if (choisi === "bureaux") ok = titre.indexOf("bureau") !== -1;
      if (choisi === "commerce") ok = titre.indexOf("commerce") !== -1;
      if (choisi === "fin de chantier") ok = titre.indexOf("chantier") !== -1;
      if (choisi === "parties communes") ok = titre.indexOf("bureau") !== -1 || titre.indexOf("commerce") !== -1;
      carte.hidden = !ok;
    });
  }
  type.addEventListener("change", function () {
    maj();
    filtrerServices();
  });
  surface.addEventListener("input", maj);
  maj();

  var form = document.getElementById("formulaire-devis");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-ok").hidden = false;
    });
  }
})();
