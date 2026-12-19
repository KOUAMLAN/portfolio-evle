import React from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import { PERSONAL_INFO } from "../personal";
import Navbar from "./Navbar";
import Contact from "./Contact";
import Footer from "./Footer";

const ServicePage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  return (
    <div className="min-h-screen bg-white text-secondary font-sans">
      <Navbar />
      <main>
        <article className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-primary mb-3">EVLE-Création</p>
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary mb-6">
              {page.heading}
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{page.intro}</p>
            {page.sections?.map((section) => (
              <section key={section.heading} className="mb-8">
                <h2 className="text-xl font-heading font-bold text-secondary mb-2">
                  {section.heading}
                </h2>
                <p className="text-gray-600 leading-relaxed">{section.text}</p>
              </section>
            ))}
            <ul className="space-y-3 mb-10">
              {page.points.map((point) => (
                <li key={point} className="flex gap-3 text-gray-700 leading-relaxed">
                  <span className="text-primary" aria-hidden="true">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/#devis"
                className="inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary"
              >
                Demander un devis
              </a>
              <a
                href="/#audit"
                className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-gray-300"
              >
                Demander un audit
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                className="inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary"
              >
                Appeler le {PERSONAL_INFO.phone}
              </a>
            </div>
          </div>
        </article>
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
