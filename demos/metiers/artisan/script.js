(function () {
  var avant = document.querySelector(".avant-apres");
  if (avant) {
    var range = avant.querySelector("input");
    var apres = avant.querySelector(".apres");
    range.addEventListener("input", function () {
      apres.style.width = range.value + "%";
      apres.querySelector("img").style.width = (10000 / range.value) + "%";
    });
  }

  var textes = {
    urgence: "Urgence : appelez maintenant. Dites la ville et le problème. Le déplacement se confirme au téléphone.",
    renovation: "Rénovation : décrivez la pièce et la ville. Un devis se prépare après l’appel.",
    entretien: "Entretien : indiquez le type d’équipement. Un créneau se fixe au téléphone."
  };
  document.querySelectorAll("[data-besoin]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-besoin]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      document.getElementById("resultat-besoin").textContent = textes[btn.getAttribute("data-besoin")];
      var besoin = btn.getAttribute("data-besoin");
      var titres = { urgence: "Dépannage", renovation: "Rénovation", entretien: "Entretien" };
      document.querySelectorAll("#prestations .carte").forEach(function (carte) {
        var titre = carte.querySelector("h3");
        carte.hidden = !titre || titre.textContent !== titres[besoin];
      });
    });
  });

  var form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-ok").hidden = false;
    });
  }
})();
