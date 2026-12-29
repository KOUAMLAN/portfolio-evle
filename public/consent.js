(function () {
  var CONSENT_KEY = "evle-analytics-consent";
  var GA_ID = "G-P6RRXNJ6B3";
  var GTM_ID = "GTM-PRRVWMCQ";
  var GTM_GA_ID = "G-CL67LDGRDK";
  var ADS_ID = "AW-18078712899";
  var ADS_CONTACT_CONVERSION = "AW-18078712899/ELGwCNeAotQdEMOIzaxD";
  var CONVERSION_KEY = "evle-ads-contact-conversion";
  var UET_ID = "343295639";

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500,
  });

  function readConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (error) {
      return null;
    }
  }

  function writeConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (error) {}
  }

  function loadScript(src) {
    var script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  function clearAnalyticsCookies() {
    var cookies = document.cookie ? document.cookie.split(";") : [];
    var host = window.location.hostname;
    var domains = ["", host, "." + host];
    cookies.forEach(function (entry) {
      var name = entry.split("=")[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl|_gac|_uet)/.test(name)) return;
      domains.forEach(function (domain) {
        document.cookie =
          name +
          "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" +
          (domain ? "; domain=" + domain : "");
      });
    });
  }

  window.evleReadAnalyticsConsent = readConsent;

  // File UET Microsoft : l’identité visiteur n’est poussée qu’après accord cookies.
  // L’e-mail et le téléphone viennent du formulaire, jamais des coordonnées du site.
  // bat.js ne se charge qu’après accord, pour ne rien envoyer avant le choix cookies.
  window.uetq = window.uetq || [];
  window.uetq.push("consent", "default", { ad_storage: "denied" });

  function normalizeUetEmail(value) {
    var email = String(value || "").trim().toLowerCase();
    return email.indexOf("@") > 0 ? email : "";
  }

  function normalizeUetPhone(value) {
    var raw = String(value || "").trim();
    if (!raw) return "";
    var digits = raw.replace(/[^\d+]/g, "");
    if (!digits) return "";
    if (digits.charAt(0) === "+") return digits;
    if (digits.indexOf("00") === 0) return "+" + digits.slice(2);
    if (digits.charAt(0) === "0" && digits.length === 10) return "+33" + digits.slice(1);
    return digits;
  }

  function pushUetPid() {
    var pending = window.__evlePendingUetPid;
    if (!pending) return;
    if (readConsent() !== "granted") return;
    window.uetq = window.uetq || [];
    window.uetq.push("set", {
      pid: {
        em: pending.em || "",
        ph: pending.ph || "",
      },
    });
  }

  window.evleSetUetPid = function (email, phone) {
    var em = normalizeUetEmail(email);
    var ph = normalizeUetPhone(phone);
    if (!em && !ph) return;
    window.__evlePendingUetPid = { em: em, ph: ph };
    pushUetPid();
  };

  function loadUet() {
    if (window.__evleUetLoaded) return;
    if (readConsent() !== "granted") return;
    window.__evleUetLoaded = true;
    window.uetq = window.uetq || [];
    window.uetq.push("consent", "update", { ad_storage: "granted" });
    (function (w, d, t, r, u) {
      var f, n, i;
      w[u] = w[u] || [];
      f = function () {
        var o = { ti: UET_ID, enableAutoSpaTracking: true };
        o.q = w[u];
        w[u] = new UET(o);
        w[u].push("pageLoad");
        pushUetPid();
      };
      n = d.createElement(t);
      n.src = r;
      n.async = 1;
      n.onload = n.onreadystatechange = function () {
        var s = this.readyState;
        s && s !== "loaded" && s !== "complete" || (f(), n.onload = n.onreadystatechange = null);
      };
      i = d.getElementsByTagName(t)[0];
      i.parentNode.insertBefore(n, i);
    })(window, document, "script", "https://bat.bing.net/bat.js", "uetq");
  }

  window.evleLoadGoogleTags = function () {
    if (window.__evleGoogleLoaded) return;
    window.__evleGoogleLoaded = true;
    window["ga-disable-" + GTM_GA_ID] = true;
    window["ga-disable-" + GA_ID] = false;

    gtag("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "denied",
      analytics_storage: "granted",
    });

    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });
    loadScript("https://www.googletagmanager.com/gtm.js?id=" + ADS_ID);
    loadScript("https://www.googletagmanager.com/gtm.js?id=" + GTM_ID);
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID);
    gtag("set", "allow_ad_personalization_signals", false);
    gtag("set", "restricted_data_processing", true);
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
    if (window.__evlePendingContactConversion) {
      window.evleTrackContactConversion(window.__evlePendingContactConversion);
    }
    pushUetPid();
    loadUet();
  };

  window.evleTrackContactConversion = function (conversionId) {
    var stamp = String(conversionId || Date.now());
    try {
      if (sessionStorage.getItem(CONVERSION_KEY) === stamp) return;
    } catch (error) {}
    if (readConsent() !== "granted") {
      window.__evlePendingContactConversion = stamp;
      return;
    }
    if (!window.__evleGoogleLoaded) {
      window.__evlePendingContactConversion = stamp;
      window.evleLoadGoogleTags();
      return;
    }
    gtag("event", "conversion", { send_to: ADS_CONTACT_CONVERSION });
    window.__evlePendingContactConversion = "";
    try {
      sessionStorage.setItem(CONVERSION_KEY, stamp);
    } catch (error) {}
  };

  window.evleGrantAnalyticsConsent = function () {
    writeConsent("granted");
    window.evleLoadGoogleTags();
  };

  window.evleDenyAnalyticsConsent = function () {
    writeConsent("denied");
    window.__evlePendingContactConversion = "";
    window.__evlePendingUetPid = null;
    window["ga-disable-" + GA_ID] = true;
    window["ga-disable-" + GTM_GA_ID] = true;
    gtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    window.uetq = window.uetq || [];
    window.uetq.push("consent", "update", { ad_storage: "denied" });
    window.__evleUetLoaded = false;
    clearAnalyticsCookies();
  };

  if (readConsent() === "granted") {
    var loaded = false;
    var startTags = function () {
      if (loaded) return;
      loaded = true;
      window.evleLoadGoogleTags();
    };
    ["pointerdown", "keydown"].forEach(function (eventName) {
      window.addEventListener(eventName, startTags, { once: true, passive: true });
    });
  }
})();
