import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeMenu from './components/HomeMenu';
import Realisations from './components/Realisations';
import CookieConsent from './components/CookieConsent';
import { SERVICE_PAGES } from './servicePages';

import HomeServices from './components/HomeServices';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

const ServicePage = lazy(() => import('./components/ServicePage'));
const RestaurantDemoPage = lazy(() => import('./components/RestaurantDemoPage'));
const TarifsPage = lazy(() => import('./components/TarifsPage'));
const QuestionsPage = lazy(() => import('./components/QuestionsPage'));
const AIChat = lazy(() => import('./components/AIChat'));

const HOME_TITLE = "EVLE-Création | création de site internet, création de site web, création de site vitrine";
const HOME_DESCRIPTION =
  "EVLE-Création : création de site internet, création de site web et création de site vitrine pour plus d’appels et de devis. Appelez le 07 46 19 64 09.";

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
  const missing = path !== "/" && !page;
  const skipFirstPageView = useRef(true);
  const [chatReady, setChatReady] = useState(false);

  useEffect(() => {
    let idleId = 0;
    let timeoutId = 0;
    const showChat = () => setChatReady(true);
    const start = () => {
      window.requestAnimationFrame(() => {
        if (typeof window.requestIdleCallback === "function") {
          idleId = window.requestIdleCallback(showChat, { timeout: 2800 });
        } else {
          timeoutId = window.setTimeout(showChat, 1200);
        }
      });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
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
    const syncPath = () => setPath(readPath());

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
        setFoldStep(8);
        scrollToHash(url.hash);
      } else {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener("popstate", syncPath);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", syncPath);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (page) {
      setMeta(page.title, page.description, page.path);
      setRobots(null);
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
    const pagePath = page ? `${page.path}/` : missing ? `${path}/` : "/";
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
  }, [page, missing, path]);

  useEffect(() => {
    if (foldStep < 8 || page) return;
    const hash = window.location.hash;
    if (!hash) return;
    scrollToHash(hash);
  }, [foldStep, page]);

  useEffect(() => {
    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;
    const startMotion = () => {
      import("./motion").then((mod) => {
        if (!cancelled) mod.playSiteMotion();
      });
    };
    const schedule = () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (typeof window.requestIdleCallback === "function") {
            idleId = window.requestIdleCallback(startMotion, { timeout: 2200 });
          } else {
            timeoutId = window.setTimeout(startMotion, 900);
          }
        });
      });
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [foldStep, page]);

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Navbar />
      <CookieConsent />
      {page ? (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          {page.path === "/creation-de-site-internet-pour-commercants" ? (
            <RestaurantDemoPage page={page} />
          ) : page.path === "/tarifs" ? (
            <TarifsPage />
          ) : page.path === "/questions" ? (
            <QuestionsPage />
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
            <Contact showDiagnostic={false} showCallback={false} />
            <Footer />
          </main>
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
