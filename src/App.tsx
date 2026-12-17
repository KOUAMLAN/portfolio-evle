import React, { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { SERVICE_PAGES } from './servicePages';

const ServicePage = lazy(() => import('./components/ServicePage'));

const About = lazy(() => import('./components/About'));
const Offers = lazy(() => import('./components/Offers'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const AIChat = lazy(() => import('./components/AIChat'));

const App: React.FC = () => {
  const path = window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
  const page = SERVICE_PAGES.find((item) => item.path === path);

  if (page) {
    return (
      <Suspense fallback={null}>
        <ServicePage page={page} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-secondary font-sans selection:bg-primary selection:text-white overflow-x-hidden w-full max-w-[100vw]">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <About />
          <Offers />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
          <AIChat />
        </Suspense>
      </main>
    </div>
  );
};

export default App;