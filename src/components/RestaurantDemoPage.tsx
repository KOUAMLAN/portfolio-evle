import React, { useEffect, useRef, useState } from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import { PERSONAL_INFO } from "../personal";
import { QuestionText } from "../keepQuestionMark";
import Footer from "./Footer";
import "../platsAfricains.css";

const TEL_HREF = PERSONAL_INFO.phoneHref;
const TEL_LABEL = PERSONAL_INFO.phone;
const EMAIL = PERSONAL_INFO.email;

const EXAMPLE_PHOTOS = [
  {
    src: "/image/carte-restaurant-reel.jpg",
    alt: "Photo d’exemple : poisson et lentilles",
  },
  {
    src: "/demos/ohmyfood/assets/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg",
    alt: "Photo d’exemple : assiette servie à table",
  },
];

type FieldErrors = Record<string, string>;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function requiredMessage(value: string, label: string) {
  return value.trim() ? "" : `${label} est obligatoire.`;
}

async function sendMail(subject: string, fields: Record<string, string>) {
  const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: subject,
      _template: "table",
      _captcha: "false",
      ...fields,
    }),
  });
  const data = (await response.json()) as { success?: string | boolean; message?: string };
  const ok = data.success === true || data.success === "true";
  if (!response.ok || !ok) {
    const raw = data.message || "";
    if (/activat/i.test(raw)) {
      throw new Error(
        `Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${EMAIL}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`
      );
    }
    throw new Error(raw || "Le message n’a pas pu partir.");
  }
}

const RestaurantDemoPage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  const [mode, setMode] = useState<"retrait" | "livraison" | "">("");
  const [orderErrors, setOrderErrors] = useState<FieldErrors>({});
  const [orderSent, setOrderSent] = useState(false);
  const [orderSendError, setOrderSendError] = useState("");
  const [orderSending, setOrderSending] = useState(false);
  const [ideaErrors, setIdeaErrors] = useState<FieldErrors>({});
  const [ideaSent, setIdeaSent] = useState(false);
  const [ideaSendError, setIdeaSendError] = useState("");
  const [ideaSending, setIdeaSending] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [pauseBanner, setPauseBanner] = useState(false);
  const touchX = useRef(0);

  const closeGallery = () => setGalleryIndex(null);
  const showGalleryPhoto = (delta: number) => {
    setGalleryIndex((current) => {
      if (current === null) return current;
      return (current + delta + EXAMPLE_PHOTOS.length) % EXAMPLE_PHOTOS.length;
    });
  };

  useEffect(() => {
    document.body.classList.add("pa-order-page");
    document.getElementById("lcp-hero")?.remove();
    return () => document.body.classList.remove("pa-order-page");
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".pa-reveal"));
    if (prefersReducedMotion()) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (galleryIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("pa-lightbox-open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") showGalleryPhoto(1);
      if (event.key === "ArrowLeft") showGalleryPhoto(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("pa-lightbox-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [galleryIndex]);

  useEffect(() => {
    if (pauseBanner || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setBannerIndex((current) => (current + 1) % EXAMPLE_PHOTOS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [pauseBanner]);

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#fff6ea] text-[#1c120c] font-sans">
      <main id="contenu" className="flex-1 pt-24">
        <div className="pa-page">
          <section className="pa-hero" aria-labelledby="commande-titre">
            <div className="pa-hero__pattern" aria-hidden="true" />
            <div className="pa-hero__orb pa-hero__orb--one" aria-hidden="true" />
            <div className="pa-hero__orb pa-hero__orb--two" aria-hidden="true" />
            <div className="pa-hero__inner">
              <p className="pa-kicker">Démonstration d’une page de commande · Nièvre</p>
              <h1 id="commande-titre">{page.heading}</h1>
              <p className="pa-hero__lead">
                Cette page montre un parcours de commande. Elle n’est pas l’offre « création de site
                internet pour commerçants ».
              </p>
              <p className="pa-hero__lead">
                <a href="/site-internet-commercant">Voir l’offre pour commerçants</a>
              </p>
              <ul className="pa-hero__facts">
                <li>Préparés à domicile</li>
                <li>Pour tous</li>
                <li>Retrait ou livraison dans la Nièvre</li>
              </ul>
              <div className="pa-actions">
                <a className="pa-btn" href="#commander">
                  Passer commande
                </a>
                <a className="pa-btn-call" href={TEL_HREF}>
                  Appeler {TEL_LABEL}
                </a>
              </div>
            </div>
          </section>

          <section className="pa-banniere" aria-roledescription="carrousel" aria-label="Bannière de photos d’exemple">
            <div className="pa-banniere__viewport">
              {EXAMPLE_PHOTOS.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`pa-banniere__slide${index === bannerIndex ? " is-active" : ""}`}
                  onClick={() => setGalleryIndex(index)}
                  aria-hidden={index !== bannerIndex}
                  tabIndex={index === bannerIndex ? 0 : -1}
                  aria-label={`Agrandir la photo d’exemple ${index + 1} de la bannière`}
                >
                  <img src={photo.src} alt={photo.alt} width={1600} height={740} />
                </button>
              ))}
              <button
                type="button"
                className="pa-banniere__ctrl pa-banniere__ctrl--prev"
                aria-label="Photo précédente de la bannière"
                onClick={() => {
                  setPauseBanner(true);
                  setBannerIndex((current) => (current - 1 + EXAMPLE_PHOTOS.length) % EXAMPLE_PHOTOS.length);
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="pa-banniere__ctrl pa-banniere__ctrl--next"
                aria-label="Photo suivante de la bannière"
                onClick={() => {
                  setPauseBanner(true);
                  setBannerIndex((current) => (current + 1) % EXAMPLE_PHOTOS.length);
                }}
              >
                ›
              </button>
              <div className="pa-banniere__dots">
                {EXAMPLE_PHOTOS.map((photo, index) => (
                  <button
                    key={photo.src}
                    type="button"
                    className={index === bannerIndex ? "is-active" : ""}
                    aria-label={`Afficher la photo d’exemple ${index + 1}`}
                    aria-current={index === bannerIndex ? "true" : undefined}
                    onClick={() => {
                      setPauseBanner(true);
                      setBannerIndex(index);
                    }}
                  />
                ))}
              </div>
            </div>
            <p className="pa-banniere__status">
              Photos d’exemple {bannerIndex + 1} / {EXAMPLE_PHOTOS.length}. Elles ne sont pas les plats préparés ici.
            </p>
          </section>

          <div className="pa-wrap">
            <section className="pa-section pa-reveal" aria-labelledby="envie-titre">
              <h2 id="envie-titre">Parcours de commande dans la Nièvre</h2>
              <p>
                Cette démonstration permet d’indiquer les plats et les quantités, la date, puis le
                retrait ou la livraison dans la Nièvre. Aucun nom de restaurant, aucune adresse de
                rue, aucun plat nommé et aucun prix ne sont publiés ici.
              </p>
            </section>

            <section className="pa-section pa-reveal" id="galerie" aria-labelledby="galerie-titre">
              <h2 id="galerie-titre">Photos d’exemple</h2>
              <p>
                Ces photos d’exemple montrent des assiettes de restaurant. Elles ne sont pas les plats
                préparés ici. Touchez une photo pour l’agrandir.
              </p>
              <ul className="pa-galerie">
                {EXAMPLE_PHOTOS.map((photo, index) => (
                  <li key={photo.src}>
                    <button
                      type="button"
                      className="pa-galerie__item"
                      onClick={() => setGalleryIndex(index)}
                      aria-label={`Agrandir la photo d’exemple ${index + 1}`}
                    >
                      <img src={photo.src} alt={photo.alt} width={800} height={560} loading="lazy" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <section className="pa-section pa-reveal" aria-labelledby="etapes-titre">
              <h2 id="etapes-titre">Commander en trois temps</h2>
              <ol className="pa-steps">
                <li className="pa-step">
                  <span>1</span>
                  <strong>Les plats</strong>
                  Indiquez les plats et les quantités que vous voulez.
                </li>
                <li className="pa-step">
                  <span>2</span>
                  <strong>La date</strong>
                  Choisissez le jour souhaité pour votre commande.
                </li>
                <li className="pa-step">
                  <span>3</span>
                  <strong>Retrait ou livraison</strong>
                  Choisissez le retrait, ou la livraison dans la Nièvre.
                </li>
              </ol>
            </section>

            <section className="pa-section pa-reveal" id="commander" aria-labelledby="form-titre">
              <h2 id="form-titre">Passer commande</h2>
              <p>
                Écrivez votre commande ci-dessous. Elle part vers {EMAIL}. Vous pouvez aussi appeler le{" "}
                <a href={TEL_HREF}>{TEL_LABEL}</a>.
              </p>
              <div className="pa-card">
                <form
                  className="pa-form"
                  noValidate
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const form = event.currentTarget;
                    const data = new FormData(form);
                    const email = String(data.get("email") || "");
                    const errors: FieldErrors = {
                      plats: requiredMessage(String(data.get("plats") || ""), "Les plats et les quantités"),
                      date: requiredMessage(String(data.get("date") || ""), "La date"),
                      mode: mode ? "" : "Le retrait ou la livraison est obligatoire.",
                      nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
                      telephone: requiredMessage(String(data.get("telephone") || ""), "Le téléphone"),
                      email: requiredMessage(email, "L’e-mail"),
                    };
                    if (errors.email === "" && !email.includes("@")) {
                      errors.email = "Indiquez une adresse e-mail valide.";
                    }
                    if (mode === "livraison") {
                      errors.adresse = requiredMessage(
                        String(data.get("adresse") || ""),
                        "L’adresse de livraison dans la Nièvre"
                      );
                    }
                    setOrderErrors(errors);
                    if (Object.values(errors).some(Boolean)) return;
                    setOrderSendError("");
                    setOrderSending(true);
                    try {
                      await sendMail("Commande de plats africains — Nièvre", {
                        Demande: "commande de plats africains",
                        Plats: String(data.get("plats") || ""),
                        Date: String(data.get("date") || ""),
                        Mode: mode === "livraison" ? "Livraison dans la Nièvre" : "Retrait",
                        Adresse: mode === "livraison" ? String(data.get("adresse") || "") : "Retrait",
                        Nom: String(data.get("nom") || ""),
                        Téléphone: String(data.get("telephone") || ""),
                        Email: email,
                        Message: String(data.get("message") || ""),
                        _replyto: email,
                      });
                      setOrderSent(true);
                      form.reset();
                      setMode("");
                    } catch (error) {
                      setOrderSendError(error instanceof Error ? error.message : "Le message n’a pas pu partir.");
                    } finally {
                      setOrderSending(false);
                    }
                  }}
                >
                  <label>
                    1. Plats et quantités
                    <textarea
                      name="plats"
                      required
                      rows={4}
                      aria-invalid={Boolean(orderErrors.plats)}
                      aria-describedby={orderErrors.plats ? "plats-erreur" : undefined}
                    />
                    {orderErrors.plats ? (
                      <span id="plats-erreur" className="pa-error">
                        {orderErrors.plats}
                      </span>
                    ) : null}
                  </label>
                  <label>
                    2. Date souhaitée
                    <input
                      type="date"
                      name="date"
                      min={today}
                      required
                      aria-invalid={Boolean(orderErrors.date)}
                      aria-describedby={orderErrors.date ? "date-erreur" : undefined}
                    />
                    {orderErrors.date ? (
                      <span id="date-erreur" className="pa-error">
                        {orderErrors.date}
                      </span>
                    ) : null}
                  </label>
                  <fieldset className="pa-choice">
                    <legend>3. Retrait ou livraison</legend>
                    <div className="pa-choice__row">
                      <label className={mode === "retrait" ? "is-on" : ""}>
                        <input
                          type="radio"
                          name="mode"
                          value="retrait"
                          checked={mode === "retrait"}
                          onChange={() => setMode("retrait")}
                        />
                        Retrait
                      </label>
                      <label className={mode === "livraison" ? "is-on" : ""}>
                        <input
                          type="radio"
                          name="mode"
                          value="livraison"
                          checked={mode === "livraison"}
                          onChange={() => setMode("livraison")}
                        />
                        Livraison dans la Nièvre
                      </label>
                    </div>
                    {orderErrors.mode ? <p className="pa-error">{orderErrors.mode}</p> : null}
                  </fieldset>
                  {mode === "livraison" ? (
                    <label>
                      Adresse de livraison dans la Nièvre
                      <input
                        type="text"
                        name="adresse"
                        autoComplete="street-address"
                        required
                        aria-invalid={Boolean(orderErrors.adresse)}
                        aria-describedby={orderErrors.adresse ? "adresse-erreur" : undefined}
                      />
                      {orderErrors.adresse ? (
                        <span id="adresse-erreur" className="pa-error">
                          {orderErrors.adresse}
                        </span>
                      ) : null}
                    </label>
                  ) : null}
                  <label>
                    Nom
                    <input
                      type="text"
                      name="nom"
                      required
                      autoComplete="name"
                      aria-invalid={Boolean(orderErrors.nom)}
                    />
                    {orderErrors.nom ? <span className="pa-error">{orderErrors.nom}</span> : null}
                  </label>
                  <label>
                    Téléphone
                    <input
                      type="tel"
                      name="telephone"
                      required
                      autoComplete="tel"
                      aria-invalid={Boolean(orderErrors.telephone)}
                    />
                    {orderErrors.telephone ? <span className="pa-error">{orderErrors.telephone}</span> : null}
                  </label>
                  <label>
                    E-mail
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      aria-invalid={Boolean(orderErrors.email)}
                    />
                    {orderErrors.email ? <span className="pa-error">{orderErrors.email}</span> : null}
                  </label>
                  <label>
                    Précision utile
                    <textarea name="message" rows={3} />
                  </label>
                  <button className="pa-submit" type="submit" disabled={orderSending}>
                    {orderSending ? "Envoi en cours…" : "Commander maintenant"}
                  </button>
                  {orderSent ? (
                    <p className="pa-ok" role="status">
                      Votre commande est partie vers {EMAIL}. Vous pouvez aussi appeler le {TEL_LABEL}.
                    </p>
                  ) : null}
                  {orderSendError ? (
                    <p className="pa-error" role="alert">
                      {orderSendError} Appelez le {TEL_LABEL}.
                    </p>
                  ) : null}
                </form>
              </div>
            </section>

            <section className="pa-section pa-reveal" id="proposer" aria-labelledby="proposer-titre">
              <h2 id="proposer-titre">Proposez le prochain plat</h2>
              <p>
                <QuestionText
                  text={`Un plat africain vous manque ? Écrivez-le ici, ou appelez le ${TEL_LABEL}. La proposition part vers ${EMAIL}.`}
                />
              </p>
              <div className="pa-card">
                <form
                  className="pa-form"
                  noValidate
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const form = event.currentTarget;
                    const data = new FormData(form);
                    const email = String(data.get("email") || "");
                    const errors: FieldErrors = {
                      plat: requiredMessage(String(data.get("plat") || ""), "Le plat proposé"),
                      nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
                      telephone: requiredMessage(String(data.get("telephone") || ""), "Le téléphone"),
                    };
                    if (email && !email.includes("@")) {
                      errors.email = "Indiquez une adresse e-mail valide.";
                    }
                    setIdeaErrors(errors);
                    if (Object.values(errors).some(Boolean)) return;
                    setIdeaSendError("");
                    setIdeaSending(true);
                    try {
                      await sendMail("Proposition de plat africain — Nièvre", {
                        Demande: "proposition de plat",
                        Plat: String(data.get("plat") || ""),
                        Nom: String(data.get("nom") || ""),
                        Téléphone: String(data.get("telephone") || ""),
                        Email: email,
                        _replyto: email,
                      });
                      setIdeaSent(true);
                      form.reset();
                    } catch (error) {
                      setIdeaSendError(error instanceof Error ? error.message : "Le message n’a pas pu partir.");
                    } finally {
                      setIdeaSending(false);
                    }
                  }}
                >
                  <label>
                    Plat proposé
                    <input type="text" name="plat" required aria-invalid={Boolean(ideaErrors.plat)} />
                    {ideaErrors.plat ? <span className="pa-error">{ideaErrors.plat}</span> : null}
                  </label>
                  <label>
                    Nom
                    <input type="text" name="nom" required autoComplete="name" />
                    {ideaErrors.nom ? <span className="pa-error">{ideaErrors.nom}</span> : null}
                  </label>
                  <label>
                    Téléphone
                    <input type="tel" name="telephone" required autoComplete="tel" />
                    {ideaErrors.telephone ? <span className="pa-error">{ideaErrors.telephone}</span> : null}
                  </label>
                  <label>
                    E-mail
                    <input type="email" name="email" autoComplete="email" />
                    {ideaErrors.email ? <span className="pa-error">{ideaErrors.email}</span> : null}
                  </label>
                  <button className="pa-submit" type="submit" disabled={ideaSending}>
                    {ideaSending ? "Envoi en cours…" : "Envoyer la proposition"}
                  </button>
                  {ideaSent ? (
                    <p className="pa-ok" role="status">
                      Votre proposition est partie vers {EMAIL}.
                    </p>
                  ) : null}
                  {ideaSendError ? (
                    <p className="pa-error" role="alert">
                      {ideaSendError} Appelez le {TEL_LABEL}.
                    </p>
                  ) : null}
                </form>
              </div>
            </section>

            <section className="pa-section pa-reveal" id="contact-commande" aria-labelledby="contact-titre">
              <h2 id="contact-titre">Commander ou appeler</h2>
              <p>Pour commander, utilisez le formulaire, le téléphone ou l’e-mail.</p>
              <p className="pa-contact-line">
                <a href={TEL_HREF}>{TEL_LABEL}</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
              <div className="pa-actions" style={{ justifyContent: "flex-start", margin: "18px 0 8px" }}>
                <a className="pa-btn" href="#commander">
                  Passer commande
                </a>
                <a className="pa-btn-call" href={TEL_HREF}>
                  Appeler {TEL_LABEL}
                </a>
              </div>
            </section>
          </div>

          <div className="pa-footer-local">
            <p>
              <a href={TEL_HREF}>{TEL_LABEL}</a>
              {" · "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>Démonstration d’une page de commande dans la Nièvre</p>
          </div>
        </div>
      </main>

      {galleryIndex !== null ? (
        <div
          className="pa-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="galerie-lightbox-titre"
          onClick={closeGallery}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0].clientX;
          }}
          onTouchEnd={(event) => {
            const delta = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(delta) < 40) return;
            showGalleryPhoto(delta < 0 ? 1 : -1);
          }}
        >
          <div className="pa-lightbox__panel" onClick={(event) => event.stopPropagation()}>
            <p id="galerie-lightbox-titre" className="pa-lightbox__label">
              Photo d’exemple {galleryIndex + 1} / {EXAMPLE_PHOTOS.length}
            </p>
            <img
              src={EXAMPLE_PHOTOS[galleryIndex].src}
              alt={EXAMPLE_PHOTOS[galleryIndex].alt}
            />
            <div className="pa-lightbox__nav">
              <button type="button" onClick={() => showGalleryPhoto(-1)}>
                Précédente
              </button>
              <button type="button" onClick={closeGallery}>
                Fermer
              </button>
              <button type="button" onClick={() => showGalleryPhoto(1)}>
                Suivante
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <a className="pa-appel-sticky" href={TEL_HREF}>
        <span>Appeler</span>
        <strong>{TEL_LABEL}</strong>
      </a>

      <Footer />
    </div>
  );
};

export default RestaurantDemoPage;
