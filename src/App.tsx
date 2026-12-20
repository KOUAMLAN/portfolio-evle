import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Realisations from './components/Realisations';
import Reviews from './components/Reviews';
import CallBar from './components/CallBar';
import { SERVICE_PAGES } from './servicePages';
import { playSiteMotion } from './motion';

const PriceStrip = lazy(() => import('./components/PriceStrip'));
const HomeServices = lazy(() => import('./components/HomeServices'));
const ServicePage = lazy(() => import('./components/ServicePage'));
const About = lazy(() => import('./components/About'));
const Offers = lazy(() => import('./components/Offers'));
const Formateurs = lazy(() => import('./components/Formateurs'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const AIChat = lazy(() => import('./components/AIChat'));

const HOME_TITLE = "EVLE-Création | création de site internet, création de site web, création de site vitrine";
const HOME_DESCRIPTION =
  "EVLE-Création : création de site internet, création de site web et création de site vitrine pour plus d’appels et de devis. Appelez le 07 46 19 64 09.";

function readPath() {
  return window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
}

function scrollToHash(hash: string) {
  let tries = 0;
  const attempt = () => {
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView();
      return;
    }
    if (tries++ < 30) window.setTimeout(attempt, 50);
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

const App: React.FC = () => {
  const [path, setPath] = useState(readPath);
  const [foldStep, setFoldStep] = useState(0);
  const page = SERVICE_PAGES.find((item) => item.path === path);
  const skipFirstPageView = useRef(true);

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
      window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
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
    } else {
      setMeta(HOME_TITLE, HOME_DESCRIPTION, "/");
    }

    if (skipFirstPageView.current) {
      skipFirstPageView.current = false;
      return;
    }
    const pagePath = page ? `${page.path}/` : "/";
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
  }, [page]);

  useEffect(() => {
    if (foldStep < 8 || page) return;
    const hash = window.location.hash;
    if (!hash) return;
    scrollToHash(hash);
  }, [foldStep, page]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      playSiteMotion();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [foldStep, page]);

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      {page ? <CallBar /> : null}
      {page ? (
        <Suspense fallback={null}>
          <ServicePage page={page} />
        </Suspense>
      ) : (
        <div className="min-h-screen bg-transparent text-secondary font-sans selection:bg-primary selection:text-white overflow-x-hidden w-full max-w-[100vw]">
          <Navbar />
          <main id="contenu">
            <Hero />
            <Realisations />
            <Reviews />
            {foldStep >= 1 ? (
              <Suspense fallback={null}>
                <PriceStrip />
                <HomeServices />
                <About />
                {foldStep >= 2 ? <Offers /> : null}
                {foldStep >= 3 ? <Formateurs /> : null}
                {foldStep >= 4 ? <Skills /> : null}
                {foldStep >= 5 ? <Projects /> : null}
                {foldStep >= 6 ? <Contact /> : null}
                {foldStep >= 8 ? (
                  <>
                    <Footer />
                    <AIChat />
                  </>
                ) : null}
              </Suspense>
            ) : null}
          </main>
        </div>
      )}
    </>
  );
};

export default App;
