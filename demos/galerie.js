(function () {
  if (window.__evleGalerie) return;
  window.__evleGalerie = true;

  var photos = [];
  var index = 0;
  var overlay = null;
  var image = null;
  var label = null;
  var touchX = 0;

  function collect() {
    photos = Array.prototype.slice.call(
      Array.prototype.filter.call(
        document.querySelectorAll(".galerie img, [data-galerie] img"),
        function (photo) { return !photo.hidden; }
      )
    );
  }

  function ensureOverlay() {
    if (overlay) return;
    overlay = document.createElement("div");
    overlay.className = "evle-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Photo agrandie");
    overlay.innerHTML =
      '<div class="evle-lightbox__panel">' +
      '<p class="evle-lightbox__label"></p>' +
      '<img alt="">' +
      '<div class="evle-lightbox__nav">' +
      '<button type="button" data-galerie-prev>Précédente</button>' +
      '<button type="button" data-galerie-close>Fermer</button>' +
      '<button type="button" data-galerie-next>Suivante</button>' +
      "</div></div>";
    document.body.appendChild(overlay);
    image = overlay.querySelector("img");
    label = overlay.querySelector(".evle-lightbox__label");
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });
    overlay.querySelector("[data-galerie-prev]").addEventListener("click", function () {
      show(-1);
    });
    overlay.querySelector("[data-galerie-next]").addEventListener("click", function () {
      show(1);
    });
    overlay.querySelector("[data-galerie-close]").addEventListener("click", close);
    overlay.addEventListener(
      "touchstart",
      function (event) {
        touchX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    overlay.addEventListener(
      "touchend",
      function (event) {
        var delta = event.changedTouches[0].clientX - touchX;
        if (Math.abs(delta) < 40) return;
        show(delta < 0 ? 1 : -1);
      },
      { passive: true }
    );
  }

  function render() {
    var photo = photos[index];
    if (!photo) return;
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt || "";
    label.textContent = "Photo " + (index + 1) + " / " + photos.length;
  }

  function open(start) {
    collect();
    if (!photos.length) return;
    ensureOverlay();
    index = start;
    render();
    overlay.classList.add("is-open");
    document.body.classList.add("evle-lightbox-open");
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.classList.remove("evle-lightbox-open");
  }

  function show(delta) {
    if (!photos.length) return;
    index = (index + delta + photos.length) % photos.length;
    render();
  }

  function bind() {
    collect();
    photos.forEach(function (photo, photoIndex) {
      if (photo.getAttribute("data-galerie-bound") === "1") return;
      photo.setAttribute("data-galerie-bound", "1");
      photo.setAttribute("tabindex", "0");
      photo.setAttribute("role", "button");
      photo.setAttribute("aria-label", "Agrandir la photo " + (photoIndex + 1));
      photo.style.cursor = "pointer";
      photo.addEventListener("click", function (event) {
        event.preventDefault();
        collect();
        open(Math.max(0, photos.indexOf(photo)));
      });
      photo.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          collect();
          open(Math.max(0, photos.indexOf(photo)));
        }
      });
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!overlay || !overlay.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") show(1);
    if (event.key === "ArrowLeft") show(-1);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
