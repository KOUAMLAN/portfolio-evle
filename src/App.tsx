import React, { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicePage from './components/ServicePage';
import { SERVICE_PAGES } from './servicePages';

const About = lazy(() => import('./components/About'));
const Offers = lazy(() => import('./components/Offers'));
const Formateurs = lazy(() => import('./components/Formateurs'));
const Skills = lazy(() => import('./components/Skills'));
const Reviews = lazy(() => import('./components/Reviews'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const AIChat = lazy(() => import('./components/AIChat'));

const HOME_TITLE = "EVLE-Création – Création, sécurité et maintenance de plateformes web";
const HOME_DESCRIPTION =
  "Site absent, site qui ne génère pas de contacts, pages lentes ou peu sûres : EVLE-Création crée, reprend, répare, sécurise et fait évoluer le site des TPE, PME, artisans, commerçants et formateurs.";

function readPath() {
  return window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
}

function setMeta(title: string, description: string, path: string) {
  document.title = title;
  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) descriptionTag.setAttribute("content", description);
  const canonical = document.querySelector('link[rel="canonical"]');
  const url = path === "/" ? "https://evle-dev.fr/" : `https://evle-dev.fr${path}/`;
  if (canonical) canonical.setAttribute("href", url);
}

const App: React.FC = () => {
  const [path, setPath] = useState(readPath);
  const page = SERVICE_PAGES.find((item) => item.path === path);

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
      if (href.startsWith("#")) return;

      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      event.preventDefault();
      window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
      setPath(readPath());
      if (url.hash) {
        window.requestAnimationFrame(() => {
          document.querySelector(url.hash)?.scrollIntoView();
        });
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
      return;
    }
    setMeta(HOME_TITLE, HOME_DESCRIPTION, "/");
  }, [page]);

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      {page ? (
        <ServicePage page={page} />
      ) : (
        <div className="min-h-screen bg-transparent text-secondary font-sans selection:bg-primary selection:text-white overflow-x-hidden w-full max-w-[100vw]">
          <Navbar />
          <main id="contenu">
            <Hero />
            <Suspense fallback={null}>
              <About />
              <Offers />
              <Formateurs />
              <Skills />
              <Projects />
              <Reviews />
              <Contact />
              <Footer />
              <AIChat />
            </Suspense>
          </main>
        </div>
      )}
    </>
  );
};

export default App;
