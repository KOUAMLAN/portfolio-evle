(function () {
  var choisis = [];
  var sortie = document.getElementById("selection");
  document.querySelectorAll("[data-plat]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var nom = btn.getAttribute("data-plat");
      var index = choisis.indexOf(nom);
      if (index === -1) {
        choisis.push(nom);
        btn.classList.add("actif");
      } else {
        choisis.splice(index, 1);
        btn.classList.remove("actif");
      }
      sortie.textContent = choisis.length
        ? "Sélection : " + choisis.join(", ") + ". Appelez pour réserver."
        : "Choisissez des plats. La sélection prépare l’appel de réservation.";
    });
  });

  var form = document.getElementById("formulaire-reservation");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-ok").hidden = false;
    });
  }
})();
