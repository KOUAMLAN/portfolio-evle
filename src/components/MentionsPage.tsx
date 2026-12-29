import React, { useEffect } from "react";
import {
  MENTIONS_HEADING,
  MENTIONS_INTRO,
  MENTIONS_SECTIONS,
} from "../mentions";
import Footer from "./Footer";
import PagePhoto from "./PagePhoto";

const MentionsPage: React.FC = () => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
    document.getElementById("lcp-copy")?.remove();
    document.getElementById("static-mobile-nav")?.remove();
  }, []);

  return (
    <div className="privacy-page min-h-screen flex flex-col bg-white text-secondary font-sans">
      <main id="contenu" className="flex-1">
        <article className="pt-20 pb-4 px-4 sm:px-6 lg:px-8">
          <div className="page-stack">
            <p className="text-sm font-semibold text-primary mb-2">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-2 leading-tight">
              {MENTIONS_HEADING}
            </h1>
            <p className="text-base text-gray-600 leading-7 mb-4">{MENTIONS_INTRO}</p>
            <PagePhoto path="/mentions-legales" />

            <div className="space-y-3">
              {MENTIONS_SECTIONS.map((section) => (
                <section key={section.heading} className="site-card">
                  <h2 className="text-xl font-heading font-bold text-secondary mb-2">
                    {section.heading}
                  </h2>
                  <p className="text-gray-600 leading-7">{section.text}</p>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default MentionsPage;
