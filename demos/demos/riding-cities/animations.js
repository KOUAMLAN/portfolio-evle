(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js-anim");

  var targets = Array.prototype.slice.call(
    document.querySelectorAll(
      ".mission h2, .mission article, .foundersSection h2, .founders article, .sectionDownload h2, .sectionDownload .button"
    )
  );

  function show(el) {
    el.classList.add("is-visible");
  }

  function revealVisible() {
    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) show(el);
    });
  }

  targets.forEach(function (el, index) {
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", Math.min(index % 4, 3) * 70 + "ms");
  });

  if (reduce) {
    targets.forEach(show);
    return;
  }

  revealVisible();

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
    );
    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  window.addEventListener("scroll", revealVisible, { passive: true });
  window.setTimeout(function () {
    targets.forEach(show);
  }, 1400);
})();
