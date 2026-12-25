(function () {
  var type = "portrait";
  var lumiere = "naturelle";
  var filtreGalerie = false;
  var sortie = document.getElementById("brief-resultat");
  function maj() {
    sortie.textContent = "Brief prêt : " + type + ", lumière " + lumiere + ". Appelez pour fixer la séance.";
    if (!filtreGalerie) return;
    document.querySelectorAll(".galerie img").forEach(function (photo) {
      photo.hidden = photo.getAttribute("data-cat") !== type;
    });
  }
  document.querySelectorAll("[data-type]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-type]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      type = btn.getAttribute("data-type");
      filtreGalerie = true;
      maj();
    });
  });
  document.querySelectorAll("[data-lumiere]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-lumiere]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      lumiere = btn.getAttribute("data-lumiere");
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
