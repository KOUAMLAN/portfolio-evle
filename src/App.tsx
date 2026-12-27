import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeMenu from './components/HomeMenu';
import Realisations from './components/Realisations';
import AvisClients from './components/AvisClients';
import CookieConsent from './components/CookieConsent';
import { SERVICE_PAGES } from './servicePages';

import HomeServices from './components/HomeServices';
import Footer from './components/Footer';
import NotFound from './components/NotFound';
import MessageSentPage from './components/MessageSentPage';

const HomeVideo = lazy(() => import('./components/HomeVideo'));
const ServicePage = lazy(() => import('./components/ServicePage'));
const RestaurantDemoPage = lazy(() => import('./components/RestaurantDemoPage'));
const TarifsPage = lazy(() => import('./components/TarifsPage'));
const QuestionsPage = lazy(() => import('./components/QuestionsPage'));
const PrivacyPage = lazy(() => import('./components/PrivacyPage'));
const AIChat = lazy(() => import('./components/AIChat'));
const Contact = lazy(() => import('./components/Contact'));

function afterIdleInteraction(callback: () => void, delayMs: number) {
  let done = false;
  const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "scroll", "touchstart"];
  const run = () => {
    if (done) return;
    done = true;
    events.forEach((event) => window.removeEventListener(event, run));
    window.clearTimeout(timeoutId);
    callback();
  };
  events.forEach((event) => window.addEventListener(event, run, { once: true, passive: true }));
  const timeoutId = window.setTimeout(run, delayMs);
  return () => {
    done = true;
    events.forEach((event) => window.removeEventListener(event, run));
    window.clearTimeout(timeoutId);
  };
}

const HOME_TITLE = "EVLE-Création | création de site internet, création de site web, création de site vitrine";
const HOME_DESCRIPTION =
  "EVLE-Création conçoit des sites internet vitrine et des boutiques en ligne pour les artisans, commerçants, petites entreprises et formateurs. J’interviens aussi pour la reprise et la refonte de sites, la maintenance, le référencement et les diagnostics ciblés de sécurité. Chaque site est pensé pour le mobile et pour faciliter les appels, les demandes de devis, les inscriptions ou les ventes.";

function readPath() {
  return window.location.pathname.replace(/\/index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "") || "/";
}

if (typeof window !== "undefined" && readPath() === "/artisans") {
  window.location.replace("/creation-de-site-internet-pour-artisans/");
}

function scrollToHash(hash: string) {
  let tries = 0;
  const attempt = () => {
    const target = document.querySelector(hash);
    if (target) {
      const customScroll = (window as Window & { evleScrollToElement?: (node: Element) => void })
        .evleScrollToElement;
      if (customScroll) customScroll(target);
      else target.scrollIntoView();
      return;
    }
    if (tries++ < 80) window.setTimeout(attempt, 50);
  };
  window.requestAnimationFrame(attempt);
}

function setMeta(title: string, description: string, path: string) {
  document.title = title;
  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) descriptionTag.setAttribute("content", description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", title);
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", description);
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute("content", title);
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) twitterDescription.setAttribute("content", description);
  const canonical = document.querySelector('link[rel="canonical"]');
  const url = path === "/" ? "https://evle-dev.fr/" : `https://evle-dev.fr${path}/`;
  if (canonical) canonical.setAttribute("href", url);
}

function setRobots(content: string | null) {
  const existing = document.querySelector('meta[name="robots"]');
  if (!content) {
    existing?.remove();
    return;
  }
  const tag = existing ?? document.createElement("meta");
  tag.setAttribute("name", "robots");
  tag.setAttribute("content", content);
  if (!existing) document.head.appendChild(tag);
}

const App: React.FC = () => {
  const [path, setPath] = useState(readPath);
  const [foldStep, setFoldStep] = useState(0);
  const page = SERVICE_PAGES.find((item) => item.path === path);
  const confirmation = path === "/message-envoye";
  const missing = path !== "/" && !page && !confirmation;
  const skipFirstPageView = useRef(true);
  const [chatReady, setChatReady] = useState(false);
  const [contactReady, setContactReady] = useState(() => {
    if (typeof window === "undefined") return false;
    const hash = window.location.hash;
    return hash === "#devis" || hash === "#contact";
  });
  const [videoReady, setVideoReady] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.location.hash === "#video";
  });
  const [videoStart, setVideoStart] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#devis" || hash === "#contact" || readPath() === "/message-envoye") {
      setContactReady(true);
      setChatReady(true);
      setVideoReady(true);
      return;
    }
    if (hash === "#video") setVideoReady(true);
    return afterIdleInteraction(() => {
      setContactReady(true);
      setChatReady(true);
      setVideoReady(true);
    }, 12000);
  }, []);

  useEffect(() => {
    let timeoutId = 0;
    const show = () => setFoldStep((step) => (step === 0 ? 1 : step));
    const start = () => {
      window.addEventListener("scroll", show, { once: true, passive: true });
      timeoutId = globalThis.setTimeout(show, 1800);
    };
    document.getElementById("lcp-copy")?.remove();
    if (window.location.hash) {
      setFoldStep(8);
      return;
    }
    setFoldStep(8);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.removeEventListener("scroll", show);
      if (timeoutId) globalThis.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (foldStep < 1 || foldStep >= 8) return;
    const idleId = window.requestIdleCallback(() => {
      setFoldStep((step) => step + 1);
    }, { timeout: 400 });
    return () => window.cancelIdleCallback(idleId);
  }, [foldStep]);

  useEffect(() => {
    const syncPath = () => {
      const next = readPath();
      setPath(next);
      if (next === "/message-envoye") {
        setChatReady(true);
        window.scrollTo(0, 0);
      }
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) return;
      if (href.startsWith("#")) {
        event.preventDefault();
        if (href === "#devis" || href === "#contact") setContactReady(true);
        setFoldStep(8);
        window.history.pushState({}, "", href);
        scrollToHash(href);
        return;
      }

      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      if (url.pathname.startsWith("/demos/")) return;

      event.preventDefault();
      const nextPath =
        url.pathname !== "/" && !url.pathname.endsWith("/") && !url.pathname.includes(".")
          ? `${url.pathname}/`
          : url.pathname;
      window.history.pushState({}, "", `${nextPath}${url.search}${url.hash}`);
      setPath(readPath());
      if (url.hash) {
        if (url.hash === "#devis" || url.hash === "#contact") setContactReady(true);
        setFoldStep(8);
        scrollToHash(url.hash);
      } else {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener("popstate", syncPath);
    window.addEventListener("evle-navigate", syncPath);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", syncPath);
      window.removeEventListener("evle-navigate", syncPath);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (page) {
      setMeta(page.title, page.description, page.path);
      setRobots(null);
    } else if (confirmation) {
      setMeta(
        "Message envoyé | EVLE-Création",
        "Confirmation d’envoi d’une demande à EVLE-Création.",
        "/message-envoye"
      );
      setRobots("noindex, follow");
    } else if (missing) {
      setMeta(
        "Page introuvable | EVLE-Création",
        "Cette adresse n’existe pas sur le site EVLE-Création.",
        path
      );
      setRobots("noindex, follow");
    } else {
      setMeta(HOME_TITLE, HOME_DESCRIPTION, "/");
      setRobots(null);
    }

    if (skipFirstPageView.current) {
      skipFirstPageView.current = false;
      return;
    }
    const pagePath = page ? `${page.path}/` : confirmation ? "/message-envoye/" : missing ? `${path}/` : "/";
    const pageLocation = `https://evle-dev.fr${pagePath === "/" ? "/" : pagePath}`;
    const dataLayer = (window as Window & { dataLayer?: Record<string, unknown>[] }).dataLayer;
    dataLayer?.push({
      event: "page_view",
      page_title: document.title,
      page_location: pageLocation,
      page_path: pagePath,
    });
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (!gtag) return;
    gtag("event", "page_view", {
      page_title: document.title,
      page_location: pageLocation,
      page_path: pagePath,
    });
  }, [page, missing, confirmation, path]);

  useEffect(() => {
    if (foldStep < 8 || page) return;
    const hash = window.location.hash;
    if (!hash) return;
    scrollToHash(hash);
  }, [foldStep, page]);

  useEffect(() => {
    let cancelled = false;
    const startMotion = () => {
      import("./motion").then((mod) => {
        if (!cancelled) mod.playSiteMotion();
      });
    };
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      window.removeEventListener("pointerdown", run);
      window.removeEventListener("keydown", run);
      window.clearTimeout(timeoutId);
      startMotion();
    };
    window.addEventListener("pointerdown", run, { once: true, passive: true });
    window.addEventListener("keydown", run, { once: true });
    const timeoutId = window.setTimeout(run, 12000);
    return () => {
      cancelled = true;
      done = true;
      window.removeEventListener("pointerdown", run);
      window.removeEventListener("keydown", run);
      window.clearTimeout(timeoutId);
    };
  }, [foldStep, page]);

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Navbar />
      <CookieConsent />
      {confirmation ? (
        <MessageSentPage />
      ) : page ? (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          {page.path === "/creation-de-site-internet-pour-commercants" ? (
            <RestaurantDemoPage page={page} />
          ) : page.path === "/tarifs" ? (
            <TarifsPage />
          ) : page.path === "/questions" ? (
            <QuestionsPage />
          ) : page.path === "/confidentialite" ? (
            <PrivacyPage />
          ) : (
            <ServicePage page={page} />
          )}
        </Suspense>
      ) : missing ? (
        <NotFound />
      ) : (
        <div className="min-h-screen flex flex-col bg-white text-secondary font-sans selection:bg-primary selection:text-white overflow-x-hidden w-full max-w-[100vw]">
          <main id="contenu" className="flex-1">
            <Hero />
            <HomeMenu />
            <HomeServices />
            <Realisations />
            <AvisClients />
            {videoReady ? (
              <Suspense
                fallback={
                  <section id="video" aria-labelledby="video-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                      <h2 id="video-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary mb-3">
                        Voir la vidéo
                      </h2>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        Lancez la vidéo, puis appelez pour parler de votre site.
                      </p>
                      <div className="home-video-frame">
                        <button
                          type="button"
                          className="home-video-play"
                          onClick={() => setVideoStart(true)}
                          aria-label="Lire la vidéo"
                        >
                          <img
                            src="/image/video-pub.jpg"
                            alt="Aperçu de la vidéo EVLE-Création"
                            width={640}
                            height={360}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="home-video-play-icon" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-5 mb-1">
                        <a
                          href="tel:+33746196409"
                          className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary hover:bg-black font-semibold whitespace-nowrap"
                        >
                          Appeler le 07 46 19 64 09
                        </a>
                      </p>
                    </div>
                  </section>
                }
              >
                <HomeVideo startPlaying={videoStart} />
              </Suspense>
            ) : (
              <section id="video" aria-labelledby="video-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <h2 id="video-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary mb-3">
                    Voir la vidéo
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Lancez la vidéo, puis appelez pour parler de votre site.
                  </p>
                  <div className="home-video-frame">
                    <button
                      type="button"
                      className="home-video-play"
                      onClick={() => {
                        setVideoStart(true);
                        setVideoReady(true);
                      }}
                      aria-label="Lire la vidéo"
                    >
                      <img
                        src="/image/video-pub.jpg"
                        alt="Aperçu de la vidéo EVLE-Création"
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="home-video-play-icon" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-5 mb-1">
                    <a
                      href="tel:+33746196409"
                      className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary hover:bg-black font-semibold whitespace-nowrap"
                    >
                      Appeler le 07 46 19 64 09
                    </a>
                  </p>
                </div>
              </section>
            )}
            {contactReady ? (
              <Suspense
                fallback={
                  <section id="contact" className="scroll-mt-28 py-8 bg-[#f7f7f8] text-center">
                    <p className="text-secondary font-semibold">Contact</p>
                    <p className="mt-2 text-secondary font-semibold">EVLE-Création</p>
                    <p className="mt-2">
                      <a href="tel:+33746196409" className="text-primary font-semibold">
                        07 46 19 64 09
                      </a>
                    </p>
                    <p className="mt-1">
                      <a href="mailto:williams@evle-dev.fr" className="text-primary font-semibold">
                        williams@evle-dev.fr
                      </a>
                    </p>
                    <p className="mt-1">
                      <a href="https://evle-dev.fr/" className="text-primary font-semibold">
                        evle-dev.fr
                      </a>
                    </p>
                    <p className="mt-1">
                      <a
                        href="https://maps.google.com/maps?cid=7825251210524493275"
                        className="text-primary font-semibold"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Voir la fiche Google
                      </a>
                      {" · "}
                      <a
                        href="https://maps.google.com/maps?cid=7825251210524493275"
                        className="text-primary font-semibold"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Voir sur Google Maps
                      </a>
                    </p>
                    <div id="devis" className="scroll-mt-28 min-h-[12rem]" />
                  </section>
                }
              >
                <Contact showDiagnostic={false} showCallback={false} />
              </Suspense>
            ) : (
              <section id="contact" className="scroll-mt-28 py-8 bg-[#f7f7f8] text-center">
                <p className="text-secondary font-semibold">Contact</p>
                <p className="mt-2 text-secondary font-semibold">EVLE-Création</p>
                <p className="mt-3">
                  <a href="tel:+33746196409" className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold">
                    07 46 19 64 09
                  </a>
                </p>
                <p className="mt-2">
                  <a href="mailto:williams@evle-dev.fr" className="text-primary font-semibold">
                    williams@evle-dev.fr
                  </a>
                </p>
                <p className="mt-1">
                  <a href="https://evle-dev.fr/" className="text-primary font-semibold">
                    evle-dev.fr
                  </a>
                </p>
                <p className="mt-1">
                  <a
                    href="https://maps.google.com/maps?cid=7825251210524493275"
                    className="text-primary font-semibold"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Voir la fiche Google
                  </a>
                  {" · "}
                  <a
                    href="https://maps.google.com/maps?cid=7825251210524493275"
                    className="text-primary font-semibold"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Voir sur Google Maps
                  </a>
                </p>
                <div id="devis" className="scroll-mt-28 min-h-[8rem]" />
              </section>
            )}
          </main>
          <Footer />
        </div>
      )}
      {chatReady ? (
        <Suspense fallback={null}>
          <AIChat />
        </Suspense>
      ) : null}
    </>
  );
};

export default App;
