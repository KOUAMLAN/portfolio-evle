(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var started = false;
  var phone = "07 46 19 64 09";
  var tel = "tel:+33746196409";

  function addCallButton() {
    if (document.querySelector(".appel-sticky")) return;
    var link = document.createElement("a");
    link.className = "appel-sticky";
    link.href = tel;
    link.textContent = "Appeler EVLE-Création " + phone;
    document.body.appendChild(link);
  }

  function demoBackHref() {
    var path = location.pathname.replace(/\\/g, "/");
    if (/\/demos\/?(index\.html)?$/.test(path)) return "/";
    var metierHome = path.match(/^(.*\/demos\/metiers\/[^/]+\/)/);
    if (metierHome && path !== metierHome[1] && path !== metierHome[1] + "index.html") {
      return metierHome[1] + "index.html";
    }
    return "/demos/index.html";
  }

  function injectChromeStyles() {
    if (document.getElementById("evle-demo-chrome-css")) return;
    var style = document.createElement("style");
    style.id = "evle-demo-chrome-css";
    style.textContent =
      ".demo-menu-btn{display:none}" +
      ".demo-menu-panel{display:none}" +
      ".demo-mobile-bar{display:none}" +
      "html,body{padding-bottom:0;margin-bottom:0}" +
      ".evle-pied{background:#1a1a1a;color:#fff;padding:32px 20px 40px;margin:32px 0 0;font:400 15px/1.55 Arial,Helvetica,sans-serif}" +
      ".evle-pied p{margin:0 0 12px;color:#e5e7eb}" +
      ".evle-pied a{color:#fff;font-weight:700}" +
      "@media (max-width:700px){" +
      "body{padding-top:58px}" +
      "header,.site-header,.header,.top-header,body>header,header nav,header .tel-lien,header .demo-retour{display:none!important}" +
      ".demo-mobile-bar{display:flex;position:fixed;top:0;left:0;right:0;z-index:10050;align-items:center;justify-content:flex-end;gap:6px;padding:8px 10px;background:rgba(255,255,255,.96);box-shadow:0 1px 0 rgba(0,0,0,.08)}" +
      ".demo-mobile-retour,.demo-mobile-accueil{display:inline-flex;align-items:center;justify-content:center;padding:8px 10px;border-radius:999px;border:1px solid #7451FC;background:#fff;color:#7451FC!important;text-decoration:none!important;font:700 13px/1.2 Arial,sans-serif;white-space:nowrap}" +
      ".demo-mobile-marque{margin-right:auto;flex:1 1 auto;min-width:0;max-width:28vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#1a1a1a!important;text-decoration:none!important;font:800 13px/1.2 Arial,sans-serif}" +
      ".demo-mobile-tel{margin-left:0;display:inline-flex;align-items:center;justify-content:center;padding:10px 12px;border-radius:999px;background:#1a1a1a;color:#fff!important;text-decoration:none;font:700 13px/1.2 Arial,sans-serif;white-space:nowrap}" +
      ".demo-menu-btn{display:flex;position:relative;top:auto;right:auto;left:auto;z-index:10051;align-items:center;justify-content:center;width:44px;height:44px;min-width:44px;border:1px solid #e5e7eb;border-radius:10px;background:#fff;color:#1a1a1a;font:700 22px/1 Arial,sans-serif;box-shadow:0 8px 20px rgba(0,0,0,.16)}" +
      ".demo-menu-panel{position:fixed;top:62px;left:12px;right:12px;z-index:10050;background:#fff;border:1px solid #ececec;border-radius:16px;box-shadow:0 18px 40px rgba(0,0,0,.18);padding:8px;max-height:min(70vh,28rem);overflow:auto}" +
      ".demo-menu-panel.is-open{display:block}" +
      ".demo-menu-panel a{display:block;padding:12px 14px;color:#1a1a1a;text-decoration:none;font:600 16px/1.3 Arial,sans-serif;border-radius:10px}" +
      ".demo-menu-voile{position:fixed;inset:0;z-index:10040;background:rgba(0,0,0,.28)}" +
      "}";
    document.head.appendChild(style);
  }

  function collectDemoLinks() {
    var items = [];
    var seen = {};
    function add(label, href) {
      if (!label || !href) return;
      var key = label + "|" + href;
      if (seen[key]) return;
      seen[key] = true;
      items.push({ label: label, href: href });
    }
    add("Retour", demoBackHref());
    add("Accueil", "/");
    document.querySelectorAll("header a[href], .site-header a[href], nav a[href]").forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var label = (link.textContent || "").replace(/\s+/g, " ").trim();
      if (!href || href === "#" || href.indexOf("javascript:") === 0) return;
      if (!label) return;
      if (/retour à l['’]accueil/i.test(label)) return;
      if (/07\s*46\s*19\s*64\s*09/.test(label)) return;
      add(label, href);
    });
    add("Appeler " + phone, tel);
    add("Tarifs", "/tarifs");
    return items;
  }

  function closeDemoMenu() {
    var panel = document.getElementById("demo-menu-panel");
    var button = document.querySelector(".demo-menu-btn");
    var voile = document.querySelector(".demo-menu-voile");
    if (panel) panel.classList.remove("is-open");
    if (button) button.setAttribute("aria-expanded", "false");
    if (voile) voile.remove();
  }

  function openDemoMenu() {
    var panel = document.getElementById("demo-menu-panel");
    var button = document.querySelector(".demo-menu-btn");
    if (!panel || !button) return;
    panel.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    if (!document.querySelector(".demo-menu-voile")) {
      var voile = document.createElement("button");
      voile.type = "button";
      voile.className = "demo-menu-voile";
      voile.setAttribute("aria-label", "Fermer le menu");
      voile.addEventListener("click", closeDemoMenu);
      document.body.appendChild(voile);
    }
  }

  function bindHistoryBack(link) {
    link.addEventListener("click", function (event) {
      try {
        var ref = document.referrer ? new URL(document.referrer) : null;
        if (ref && ref.origin === location.origin && window.history.length > 1) {
          event.preventDefault();
          history.back();
        }
      } catch (err) {}
    });
  }

  function makeReturnLink(className) {
    var back = document.createElement("a");
    back.className = className;
    back.href = "/";
    back.textContent = "Retour";
    bindHistoryBack(back);
    return back;
  }

  function makeHomeLink(className) {
    var home = document.createElement("a");
    home.className = className;
    home.href = "/";
    home.textContent = "Accueil";
    return home;
  }

  function addMobileMenu() {
    if (document.querySelector(".demo-menu-btn")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "demo-menu-btn";
    button.setAttribute("aria-label", "Ouvrir le menu");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "demo-menu-panel");
    button.textContent = "☰";
    var panel = document.createElement("nav");
    panel.id = "demo-menu-panel";
    panel.className = "demo-menu-panel";
    panel.setAttribute("aria-label", "Menu de navigation");
    collectDemoLinks().forEach(function (item) {
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      link.addEventListener("click", closeDemoMenu);
      panel.appendChild(link);
    });
    button.addEventListener("click", function () {
      if (panel.classList.contains("is-open")) closeDemoMenu();
      else openDemoMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDemoMenu();
    });
    window.addEventListener("scroll", closeDemoMenu, { passive: true });
    var bar = document.createElement("div");
    bar.className = "demo-mobile-bar";
    var marque = document.querySelector(".marque, header h1, .header__logo-txt");
    var brand = document.createElement("a");
    brand.className = "demo-mobile-marque";
    brand.href = (marque && marque.getAttribute("href")) || location.pathname;
    brand.textContent = ((marque && (marque.textContent || "").replace(/\s+/g, " ").trim()) || (document.title || "EVLE").split(" - ")[0].split("|")[0]).trim();
    var call = document.createElement("a");
    call.className = "demo-mobile-tel";
    call.href = tel;
    call.textContent = phone;
    bar.appendChild(makeReturnLink("demo-mobile-retour"));
    bar.appendChild(makeHomeLink("demo-mobile-accueil"));
    bar.appendChild(brand);
    bar.appendChild(call);
    bar.appendChild(button);
    document.body.appendChild(bar);
    document.body.appendChild(panel);
  }

  function addEvleFooter() {
    if (document.querySelector(".evle-pied")) return;
    var footer = document.createElement("footer");
    footer.className = "evle-pied";
    footer.innerHTML =
      "<p>EVLE-Création — plus d’appels, de devis et de ventes grâce à un site adapté au mobile et à tous les écrans</p>" +
      "<p><a href=\"/tarifs\">Voir le détail des tarifs</a></p>" +
      "<p><a href=\"" + tel + "\">" + phone + "</a> · <a href=\"mailto:williams@evle-dev.fr\">williams@evle-dev.fr</a></p>";
    document.body.appendChild(footer);
  }

  function startChrome() {
    if (window.__evleDemoChrome) return;
    window.__evleDemoChrome = true;
    injectChromeStyles();
    addTopReturn();
    addMobileMenu();
    addEvleFooter();
  }

  function addTopReturn() {
    if (/\/demos\/?(index\.html)?$/.test(location.pathname.replace(/\\/g, "/"))) return;
    if (document.querySelector(".demo-retour")) return;
    var wrap = document.createElement("nav");
    wrap.className = "demo-retour";
    wrap.setAttribute("aria-label", "Retour");
    wrap.appendChild(makeReturnLink("demo-retour-lien"));
    wrap.appendChild(makeHomeLink("demo-retour-lien demo-retour-accueil"));
    var header = document.querySelector(".site-header, header");
    if (header) header.insertBefore(wrap, header.firstChild);
    else document.body.insertBefore(wrap, document.body.firstChild);
  }

  function addHeroCall() {
    var hero = document.querySelector(".hero > div");
    if (!hero || hero.querySelector(".appel-hero")) return;
    var link = document.createElement("a");
    link.className = "appel-hero";
    link.href = tel;
    link.textContent = "Appeler " + phone;
    hero.appendChild(link);
  }

  function isFormateurDemo() {
    return /\/formateur\//.test(location.pathname);
  }

  function addMarquee() {
    if (document.querySelector(".appel-marquee") || document.querySelector(".demo-avis")) return;
    var band = document.createElement("div");
    band.className = "appel-marquee";
    var piste = document.createElement("div");
    piste.className = "appel-marquee-piste";
    piste.textContent = "Démonstration · " + phone;
    band.appendChild(piste);
    var header = document.querySelector(".site-header, header");
    if (header && header.parentNode) header.parentNode.insertBefore(band, header.nextSibling);
    else document.body.insertBefore(band, document.body.firstChild);
  }

  function keepCallReachable() {
    var btn = document.querySelector(".appel-sticky");
    if (!btn) return;
    function overlaps(a, b) {
      return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
    }
    function check() {
      if (window.innerWidth > 700) {
        btn.classList.remove("appel-sticky-cache");
        return;
      }
      var box = btn.getBoundingClientRect();
      var hide = false;
      document.querySelectorAll("button, .choix, .carte, .formation-carte, .btn, .fiche, input, select, textarea, a.btn-plein").forEach(function (item) {
        if (item === btn || btn.contains(item) || item.closest(".appel-sticky")) return;
        var other = item.getBoundingClientRect();
        if (other.width < 8 || other.height < 8) return;
        if (overlaps(box, other)) hide = true;
      });
      btn.classList.toggle("appel-sticky-cache", hide);
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    window.setTimeout(check, 400);
  }

  function fromSearchOrSocial() {
    var ref = (document.referrer || "").toLowerCase();
    var query = (location.search || "").toLowerCase();
    return /[?&](utm_source|appel|gclid|gbraid|wbraid)=/.test(query) ||
      /google\.|bing\.|qwant\.|yahoo\.|duckduckgo\.|facebook\.|instagram\.|linkedin\.|tiktok\.|twitter\.|x\.com|whatsapp\.|googleads\./.test(ref);
  }

  function addSourceBanner() {
    if (!fromSearchOrSocial() || document.querySelector(".appel-bandeau")) return;
    var band = document.createElement("div");
    band.className = "appel-bandeau";
    band.innerHTML = "<p>Vous arrivez de Google ou d’un réseau. Ce site d’exemple montre un métier. L’appel arrive chez EVLE-Création.</p><a href=\"" + tel + "\">Appeler EVLE-Création " + phone + "</a>";
    var header = document.querySelector(".site-header, header");
    if (header && header.parentNode) header.parentNode.insertBefore(band, header.nextSibling);
    else document.body.insertBefore(band, document.body.firstChild);
  }

  function addJsonLd() {
    if (document.querySelector('script[type="application/ld+json"]')) return;
    var data = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "EVLE-Création — " + document.title,
      telephone: "+33746196409",
      description: (document.querySelector('meta[name="description"]') || {}).content || document.title
    };
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  function collectItems() {
    return Array.prototype.slice.call(
      document.querySelectorAll("section, article, .carte, .card, .formation-carte, .innovation, .fiche, header, footer, form")
    ).filter(function (item) {
      if (item.classList.contains("appel-sticky") || item.closest(".appel-sticky")) return false;
      if (item.classList.contains("evle-pied") || item.closest(".evle-pied, .demo-menu-panel, .demo-menu-btn, .demo-mobile-bar")) return false;
      if (item.closest(".SliderContainer, .carousel, .SlideCard, #banner, .appel-marquee, .appel-bandeau, .appel-voile")) return false;
      if (item.classList.contains("SlideCard") || item.classList.contains("carousel-item")) return false;
      if (item.tagName === "HEADER" || item.classList.contains("hero") || item.classList.contains("site-header")) return false;
      return true;
    });
  }

  function showAll(items) {
    items.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  function bindClicks() {
    document.addEventListener("click", function (event) {
      var target = event.target.closest("button, .btn, .appel-hero, .appel-sticky, .fiche, .carte, .plat");
      if (!target || reduceMotion || !window.gsap) return;
      gsap.fromTo(target, { scale: 0.96 }, { scale: 1, duration: 0.32, ease: "power3.out" });
      var result = document.querySelector(".resultat, #selection, #finder-resultat, #resultat-besoin, #compare-resultat");
      if (result) {
        result.classList.remove("is-live");
        void result.offsetWidth;
        result.classList.add("is-live");
      }
    });
  }

  function bindTilt() {
    if (reduceMotion || !window.gsap) return;
    document.querySelectorAll(".carte, .fiche, .formation-carte, .card, article.carte").forEach(function (card) {
      if (card.dataset.tilt === "1") return;
      card.dataset.tilt = "1";
      card.addEventListener("mousemove", function (event) {
        var box = card.getBoundingClientRect();
        var x = (event.clientX - box.left) / box.width - 0.5;
        var y = (event.clientY - box.top) / box.height - 0.5;
        gsap.to(card, {
          rotateY: x * 10,
          rotateX: -y * 10,
          transformPerspective: 900,
          duration: 0.28,
          ease: "power2.out"
        });
      });
      card.addEventListener("mouseleave", function () {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.45, ease: "power3.out" });
      });
    });
  }

  function bindMagnetic() {
    if (reduceMotion || !window.gsap) return;
    document.querySelectorAll(".appel-sticky, .appel-hero, .btn-plein, .tel-lien").forEach(function (btn) {
      if (btn.dataset.magnet === "1") return;
      btn.dataset.magnet = "1";
      btn.addEventListener("mousemove", function (event) {
        var box = btn.getBoundingClientRect();
        gsap.to(btn, {
          x: (event.clientX - box.left - box.width / 2) * 0.22,
          y: (event.clientY - box.top - box.height / 2) * 0.22,
          duration: 0.2,
          ease: "power2.out"
        });
      });
      btn.addEventListener("mouseleave", function () {
        gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: "power3.out" });
      });
    });
  }

  function revealWithObserver(items) {
    document.documentElement.classList.add("reveal-ready");
    items.forEach(function (item) {
      item.classList.add("reveal-item");
    });
    if (!("IntersectionObserver" in window)) {
      showAll(items);
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function startLenis() {
    if (!window.Lenis || reduceMotion) return;
    document.documentElement.style.scrollBehavior = "auto";
    var lenis = new Lenis({ autoRaf: false, lerp: 0.08 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  function playEnter() {
    if (reduceMotion) return;
    var voile = document.createElement("div");
    voile.className = "appel-voile";
    document.body.appendChild(voile);
    gsap.to(voile, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.85,
      ease: "power4.inOut",
      onComplete: function () {
        voile.remove();
      }
    });
  }

  function revealWithGsap() {
    var items = collectItems();
    document.documentElement.classList.add("reveal-ready");
    items.forEach(function (item) {
      item.classList.add("reveal-item");
    });

    gsap.registerPlugin(ScrollTrigger);
    startLenis();
    playEnter();
    bindTilt();
    bindMagnetic();

    var heroTitle = document.querySelector(".hero h1, h1");
    if (heroTitle) {
      gsap.from(heroTitle, { y: 36, duration: 0.7, ease: "power4.out" });
    }

    var kicker = document.querySelector(".hero .kicker, .kicker");
    if (kicker) {
      gsap.from(kicker, { y: 16, duration: 0.5, ease: "power3.out" });
    }

    var photo = document.querySelector(".hero-photo img");
    if (photo) {
      gsap.fromTo(photo, {
        scale: 1.22,
        clipPath: "inset(18% 18% 18% 18% round 28px)"
      }, {
        scale: 1,
        clipPath: "inset(0% 0% 0% 0% round 18px)",
        duration: 1.25,
        ease: "power3.out"
      });
      gsap.to(photo, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-photo",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }

    var heroCall = document.querySelector(".appel-hero");
    if (heroCall) {
      gsap.from(heroCall, { y: 22, opacity: 0, duration: 0.55, delay: 0.18, ease: "power3.out" });
    }

    items.forEach(function (item, index) {
      gsap.to(item, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: Math.min(index * 0.04, 0.2),
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        onStart: function () {
          item.classList.add("is-visible");
        }
      });
    });

    var gallery = document.querySelectorAll(".galerie img, .grille .carte img, .hero-photo img");
    if (gallery.length) {
      gsap.from(gallery, {
        y: 28,
        scale: 1.06,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gallery[0],
          start: "top 92%"
        }
      });
    }

    var button = document.querySelector(".appel-sticky");
    if (button) {
      gsap.from(button, { y: 36, opacity: 0, duration: 0.55, delay: 0.2, ease: "power3.out" });
    }
    ScrollTrigger.refresh();
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function runAnimations() {
    if (started) return;
    started = true;
    addCallButton();
    addHeroCall();
    addMarquee();
    addSourceBanner();
    addJsonLd();
    bindClicks();
    keepCallReachable();
    var items = collectItems();
    if (reduceMotion || items.length === 0) {
      showAll(items);
      return;
    }

    loadScript("https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js")
      .then(function () {
        return Promise.all([
          loadScript("https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"),
          loadScript("https://cdn.jsdelivr.net/npm/lenis@1.3.31/dist/lenis.min.js")
        ]);
      })
      .then(function () {
        revealWithGsap();
      })
      .catch(function () {
        revealWithObserver(collectItems());
      });
  }

  function waitForContent(done) {
    var root = document.getElementById("root");
    if (!root) {
      done();
      return;
    }
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (root.children.length > 0 || tries > 40) {
        clearInterval(timer);
        done();
      }
    }, 50);
  }

  function start() {
    waitForContent(runAnimations);
  }

  if (document.body) startChrome();
  else document.addEventListener("DOMContentLoaded", startChrome);

  if (document.readyState === "complete") {
    start();
  } else {
    window.addEventListener("load", start);
  }
})();
