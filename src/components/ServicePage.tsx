import React from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import { PERSONAL_INFO } from "../personal";
import Navbar from "./Navbar";
import Contact from "./Contact";
import Footer from "./Footer";

const ServicePage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  return (
    <div className="min-h-screen bg-[#f7f6ff] text-secondary font-sans">
      <Navbar />
      <main>
        <article className="page-enter pt-32 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-primary mb-4">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-8 leading-tight">
              {page.heading}
            </h1>
            <p className="text-lg text-gray-600 leading-8 mb-12">{page.intro}</p>
            {page.sections?.map((section) => (
              <section key={section.heading} className="mb-12">
                <h2 className="text-2xl font-heading font-bold text-secondary mb-4">
                  {section.heading}
                </h2>
                <p className="text-gray-600 leading-8">{section.text}</p>
              </section>
            ))}
            <ul className="space-y-5 mb-14">
              {page.points.map((point) => (
                <li key={point} className="flex gap-3 text-gray-700 leading-relaxed">
                  <span className="text-primary" aria-hidden="true">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#devis"
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
              >
                Demander un devis
              </a>
              <a
                href="#audit"
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full border border-primary text-primary bg-white font-semibold"
              >
                Demander un audit
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold"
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
