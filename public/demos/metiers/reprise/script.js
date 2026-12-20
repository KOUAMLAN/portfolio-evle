(function () {
  var sortie = document.getElementById("reprise-resultat");
  document.querySelectorAll("[data-vue]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-vue]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      var apres = btn.getAttribute("data-vue") === "apres";
      document.getElementById("vue-avant").hidden = apres;
      document.getElementById("vue-apres").hidden = !apres;
      sortie.textContent = apres
        ? "Après : le téléphone et le formulaire se voient tout de suite. Le visiteur peut appeler."
        : "Avant : le téléphone est difficile à trouver. Le visiteur part sans appeler.";
    });
  });

  var form = document.getElementById("formulaire-reprise");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-ok").hidden = false;
    });
  }
})();
