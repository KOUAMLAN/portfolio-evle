(function () {
  var type = document.getElementById("type-lieu");
  var surface = document.getElementById("surface");
  var sortie = document.getElementById("surface-resultat");
  function maj() {
    sortie.textContent = "Demande préparée : " + type.value + ", environ " + surface.value + " m². Le devis se confirme au téléphone. Aucun prix n’est affiché ici.";
  }
  type.addEventListener("change", maj);
  surface.addEventListener("input", maj);
  maj();
})();
