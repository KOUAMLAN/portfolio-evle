import React, { useEffect } from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import { PERSONAL_INFO } from "../personal";
import Navbar from "./Navbar";
import Contact from "./Contact";
import Footer from "./Footer";

const ServicePage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f7f8] text-secondary font-sans">
      <Navbar />
      <main>
        <article className="page-enter pt-28 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="oc-card max-w-4xl mx-auto bg-white rounded-3xl shadow-md border border-gray-100 p-4 sm:p-8 flex flex-col gap-6">
            <div className="relative w-full aspect-video overflow-hidden rounded-2xl bg-gray-200">
              <img
                src="/image/hero-lcp.jpg?v=4"
                alt="Site EVLE-Création sur ordinateur et mobile"
                className="w-full h-full object-cover block"
                width={1200}
                height={675}
              />
            </div>
            <div className="flex flex-col gap-4 min-w-0">
              <p className="text-sm font-semibold text-primary">EVLE-Création</p>
              <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary leading-tight">
                {page.heading}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-8">{page.intro}</p>
              {page.sections?.map((section) => (
                <section key={section.heading} className="pt-2">
                  <h2 className="text-2xl font-heading font-bold text-secondary mb-3">
                    {section.heading}
                  </h2>
                  <p className="text-gray-600 leading-8">{section.text}</p>
                </section>
              ))}
              <ul className="space-y-4">
                {page.points.map((point) => (
                  <li key={point} className="flex gap-3 text-gray-700 leading-relaxed">
                    <span className="text-primary" aria-hidden="true">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 pt-4 mt-2 border-t border-gray-100">
                <a
                  href="#devis"
                  className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold whitespace-nowrap"
                >
                  Demander un devis
                </a>
                <a
                  href="#audit"
                  className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full border border-primary text-primary bg-white font-semibold whitespace-nowrap"
                >
                  Demander un audit
                </a>
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
                >
                  Appeler le {PERSONAL_INFO.phone}
                </a>
              </div>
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
