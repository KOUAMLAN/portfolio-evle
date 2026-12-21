import React, { useEffect, useMemo, useState } from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import Footer from "./Footer";
import {
  COORDONNEES_RESTAURANT,
  GALERIE,
  MARQUE_DEMO,
  OCCASIONS,
  PLATS_DU_MOMENT,
  RESTAURANTS,
  RestaurantOmf,
  ingredientsDeBase,
  trouverPlat,
} from "../ohmyfoodData";
import "../ohmyfood.css";

const TEL_HREF = "tel:+33746196409";
const TEL_LABEL = "07 46 19 64 09";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function HeartIcon({ liked, onToggle, label }: { liked: boolean; onToggle: () => void; label: string }) {
  return (
    <button
      type="button"
      className={`omf-heart${liked ? " is-liked" : ""}`}
      aria-pressed={liked}
      aria-label={label}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onToggle();
      }}
    >
      <svg className="omf-heart-line" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12.1 21s-7.2-4.4-9.4-8.2C.6 9.6 2.2 6 5.6 6c1.9 0 3.2 1 4.1 2.2C10.6 7 11.9 6 13.8 6c3.4 0 5 3.6 2.9 6.8C14.5 16.6 12.1 21 12.1 21z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
      <svg className="omf-heart-fill" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.1 21s-7.2-4.4-9.4-8.2C.6 9.6 2.2 6 5.6 6c1.9 0 3.2 1 4.1 2.2C10.6 7 11.9 6 13.8 6c3.4 0 5 3.6 2.9 6.8C14.5 16.6 12.1 21 12.1 21z" />
      </svg>
    </button>
  );
}

type CommandeExemple = Record<string, string[]>;

function ComposerDigital({
  carte,
  commande,
  platActif,
  pulse,
  onChoisirPlat,
  onRetirerPlat,
  onToggleIngredient,
}: {
  carte: RestaurantOmf;
  commande: CommandeExemple;
  platActif: string | null;
  pulse: number;
  onChoisirPlat: (platId: string) => void;
  onRetirerPlat: (platId: string) => void;
  onToggleIngredient: (platId: string, ingredientId: string) => void;
}) {
  const platOuvert = platActif ? trouverPlat(carte, platActif) : null;
  const lignes = Object.keys(commande)
    .map((platId) => {
      const trouve = trouverPlat(carte, platId);
      if (!trouve) return null;
      const choisis = commande[platId] ?? [];
      const noms = trouve.plat.ingredients.filter((item) => choisis.includes(item.id)).map((item) => item.nom);
      return { ...trouve, ingredients: noms };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="fm-composer__layout">
      <div className="fm-composer__choix">
        <p className="fm-composer__carte">Carte d’exemple : {carte.nom}</p>
        {carte.menu.map((categorie) => (
          <section key={categorie.name} className="fm-composer__groupe" aria-label={categorie.titre}>
            <h3>{categorie.titre}</h3>
            <div className="fm-plats">
              {categorie.plats.map((plat, index) => {
                const choisi = Boolean(commande[plat.id]);
                const actif = platActif === plat.id;
                return (
                  <button
                    key={plat.id}
                    type="button"
                    className={`fm-plat${choisi ? " is-selected" : ""}${actif ? " is-active" : ""}`}
                    style={{ animationDelay: `${index * 70}ms` }}
                    aria-pressed={choisi}
                    onClick={() => onChoisirPlat(plat.id)}
                  >
                    <span className="fm-plat__media">
                      <img src={plat.image} alt="" />
                    </span>
                    <span className="fm-plat__body">
                      <strong>{plat.nom}</strong>
                      <em>{plat.detail}</em>
                      <span className="fm-plat__prix">{plat.prix}</span>
                    </span>
                    <span className="fm-plat__etat">{choisi ? "Sélectionné" : "Choisir"}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        <div className={`fm-ingredients${platOuvert ? " is-open" : ""}`} aria-live="polite">
          {platOuvert ? (
            <>
              <h3>Ingrédients d’exemple · {platOuvert.plat.nom}</h3>
              <p>
                Cliquez un ingrédient pour l’ajouter ou le retirer. La liste réelle sera indiquée lorsque la
                carte sera fournie. Aucun allergène n’est inventé ici.
              </p>
              <div className="fm-ingredients__chips">
                {platOuvert.plat.ingredients.map((ingredient) => {
                  const ajoute = (commande[platOuvert.plat.id] ?? []).includes(ingredient.id);
                  return (
                    <button
                      key={ingredient.id}
                      type="button"
                      className={`fm-chip${ajoute ? " is-on" : ""}`}
                      aria-pressed={ajoute}
                      onClick={() => onToggleIngredient(platOuvert.plat.id, ingredient.id)}
                    >
                      <span aria-hidden="true">{ajoute ? "✓" : "+"}</span>
                      {ingredient.nom}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <h3>Ingrédients d’exemple</h3>
              <p>Cliquez un plat : il apparaît sélectionné, puis vous ajoutez ou retirez les ingrédients.</p>
            </>
          )}
        </div>
      </div>

      <aside className={`fm-assiette${pulse ? " is-live" : ""}`} aria-live="polite">
        <div className="fm-assiette__vapeur" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="fm-assiette__plate">
          <img src={platOuvert?.plat.image ?? carte.carte} alt="" />
        </div>
        <p className="fm-assiette__kicker">Commande d’exemple</p>
        <ul className="fm-assiette__liste">
          {lignes.length ? (
            lignes.map((item) => (
              <li key={item.plat.id} className="fm-assiette__ligne">
                <span>{item.categorie}</span>
                <strong>{item.plat.nom}</strong>
                <em>{item.ingredients.length ? item.ingredients.join(" · ") : "Aucun ingrédient ajouté"}</em>
                <small>{item.plat.prix}</small>
                <button type="button" className="fm-assiette__retirer" onClick={() => onRetirerPlat(item.plat.id)}>
                  Retirer
                </button>
              </li>
            ))
          ) : (
            <li>
              <span>Assiette</span>
              <strong>Cliquez un plat pour commencer</strong>
            </li>
          )}
        </ul>
        <p className="fm-assiette__note">
          Démonstration uniquement. Aucune commande réelle n’est envoyée. Pour confirmer, appelez
          EVLE-Création.
        </p>
        <a className="fm-appel-btn" href={TEL_HREF}>
          Appeler {TEL_LABEL}
        </a>
      </aside>
    </div>
  );
}

const RestaurantDemoPage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  const [loader, setLoader] = useState(() => !prefersReducedMotion());
  const [slide, setSlide] = useState(0);
  const [pauseBanner, setPauseBanner] = useState(false);
  const [choix, setChoix] = useState("");
  const [restaurant, setRestaurant] = useState<RestaurantOmf | null>(null);
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  const [filtre, setFiltre] = useState("Tous");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [reservationEnvoyee, setReservationEnvoyee] = useState(false);
  const [paiementEnvoye, setPaiementEnvoye] = useState(false);
  const [occasion, setOccasion] = useState<(typeof OCCASIONS)[number]["id"]>("quotidien");
  const [commande, setCommande] = useState<CommandeExemple>({});
  const [platActif, setPlatActif] = useState<string | null>(null);
  const [pulse, setPulse] = useState(0);

  const tags = useMemo(() => ["Tous", ...Array.from(new Set(GALERIE.map((item) => item.tag)))], []);
  const galerieVisible = GALERIE.filter((item) => filtre === "Tous" || item.tag === filtre);
  const occasionActive = OCCASIONS.find((item) => item.id === occasion) ?? OCCASIONS[0];
  const carteOccasion = RESTAURANTS.find((item) => item.slug === occasionActive.slug) ?? RESTAURANTS[0];
  const carteActive = restaurant ?? carteOccasion;
  const nbPlats = Object.keys(commande).length;

  const marquerPulse = () => setPulse((actuel) => actuel + 1);

  const choisirPlat = (platId: string, carte: RestaurantOmf = carteActive) => {
    const trouve = trouverPlat(carte, platId);
    if (!trouve) return;
    setPlatActif(platId);
    setCommande((actuel) => {
      if (actuel[platId]) return actuel;
      return { ...actuel, [platId]: ingredientsDeBase(trouve.plat) };
    });
    marquerPulse();
  };

  const retirerPlat = (platId: string) => {
    setCommande((actuel) => {
      const suivant = { ...actuel };
      delete suivant[platId];
      return suivant;
    });
    setPlatActif((actuel) => (actuel === platId ? null : actuel));
    marquerPulse();
  };

  const toggleIngredient = (platId: string, ingredientId: string) => {
    setCommande((actuel) => {
      const deja = actuel[platId] ?? [];
      const suivant = deja.includes(ingredientId)
        ? deja.filter((id) => id !== ingredientId)
        : [...deja, ingredientId];
      return { ...actuel, [platId]: suivant };
    });
    setPlatActif(platId);
    marquerPulse();
  };

  const changerOccasion = (id: (typeof OCCASIONS)[number]["id"], slug: string) => {
    setOccasion(id);
    setCommande({});
    setPlatActif(null);
    const carte = RESTAURANTS.find((item) => item.slug === slug);
    if (carte) setChoix(carte.nom);
    document.getElementById("composer")?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const choisirDepuisMoment = (slug: string, platId: string) => {
    const occasionTrouvee = OCCASIONS.find((item) => item.slug === slug);
    if (occasionTrouvee) setOccasion(occasionTrouvee.id);
    setRestaurant(null);
    const carte = RESTAURANTS.find((item) => item.slug === slug);
    const platTrouve = carte ? trouverPlat(carte, platId) : null;
    if (carte && platTrouve) {
      setChoix(carte.nom);
      setCommande({ [platId]: ingredientsDeBase(platTrouve.plat) });
      setPlatActif(platId);
      marquerPulse();
    }
    window.setTimeout(() => {
      document.getElementById("composer")?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }, 40);
  };

  useEffect(() => {
    document.body.classList.add("fm-demo-page");
    return () => document.body.classList.remove("fm-demo-page");
  }, []);

  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
    if (!loader) return;
    const timer = window.setTimeout(() => setLoader(false), prefersReducedMotion() ? 0 : 2200);
    return () => window.clearTimeout(timer);
  }, [loader]);

  useEffect(() => {
    if (restaurant || pauseBanner || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % RESTAURANTS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [restaurant, pauseBanner]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (lightbox === null) return;
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((index) => (index === null ? 0 : (index + 1) % galerieVisible.length));
      if (event.key === "ArrowLeft") {
        setLightbox((index) => (index === null ? 0 : (index - 1 + galerieVisible.length) % galerieVisible.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, galerieVisible.length]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".fm-reveal"));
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
  }, [restaurant, occasion, filtre, loader]);

  const ouvrirRestaurant = (item: RestaurantOmf) => {
    setRestaurant(item);
    setChoix(item.nom);
    const occasionTrouvee = OCCASIONS.find((entree) => entree.slug === item.slug);
    if (occasionTrouvee) setOccasion(occasionTrouvee.id);
    setCommande({});
    setPlatActif(null);
    window.scrollTo(0, 0);
  };

  const choisirDepuisBanniere = (item: RestaurantOmf) => {
    setPauseBanner(true);
    setChoix(item.nom);
    const occasionTrouvee = OCCASIONS.find((entree) => entree.slug === item.slug);
    if (occasionTrouvee) setOccasion(occasionTrouvee.id);
    setRestaurant(null);
    setCommande({});
    setPlatActif(null);
    document.getElementById("composer")?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const toggleLike = (slug: string) => {
    setLikes((actuel) => ({ ...actuel, [slug]: !actuel[slug] }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans">
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="omf-heart-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgb(147, 86, 220)" />
            <stop offset="100%" stopColor="#ff79da" />
          </linearGradient>
        </defs>
      </svg>

      {loader ? (
        <div className="omf-loader" role="status" aria-live="polite">
          <p className="fm-loader__marque">{MARQUE_DEMO}</p>
          <p className="fm-loader__sous">préparation à domicile</p>
          <div className="omf-loader__dots" aria-hidden="true">
            <span className="omf-loader__dot" />
            <span className="omf-loader__dot" />
            <span className="omf-loader__dot" />
            <span className="omf-loader__dot" />
          </div>
        </div>
      ) : null}

      <main id="contenu" className="flex-1 pt-24">
        <div className="omf fm-page">
          <p className="omf-demo">
            Démonstration / exemple — pas un site client livré · {page.heading}. Le nom de l’activité reste à
            renseigner.
          </p>

          {restaurant ? (
            <div className="fm-vue-carte">
              <header className="omf-header">
                <div className="omf-header__logo-container omf-header__logo-container--no-shadow omf-header__logo-container--alt-size">
                  <button
                    type="button"
                    className="omf-header__back"
                    aria-label="Retour aux cartes"
                    onClick={() => {
                      setRestaurant(null);
                      window.scrollTo(0, 0);
                    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                  <h1 className="omf-header__logo-txt">{restaurant.nom}</h1>
                </div>
              </header>
              <article className="omf-page">
                <img className="omf-page__picture" src={restaurant.pageImage} alt={restaurant.altPage} />
                <div className="omf-page__headline">
                  <h2 className="omf-page__title">{restaurant.nom}</h2>
                  <div className="omf-page__like">
                    <HeartIcon
                      liked={Boolean(likes[restaurant.slug])}
                      onToggle={() => toggleLike(restaurant.slug)}
                      label={`Aimer ${restaurant.nom}`}
                    />
                  </div>
                </div>
                <p className="fm-menu-note">
                  Carte d’exemple. Cliquez un plat, puis ajoutez ou retirez les ingrédients. Les plats, prix et
                  allergènes réels seront indiqués lorsque la carte sera fournie.
                </p>
                <section className="fm-composer fm-composer--carte" id="composer-carte" aria-labelledby="composer-carte-titre">
                  <h2 id="composer-carte-titre">Choisir les plats de cette carte</h2>
                  <ComposerDigital
                    carte={restaurant}
                    commande={commande}
                    platActif={platActif}
                    pulse={pulse}
                    onChoisirPlat={(platId) => choisirPlat(platId, restaurant)}
                    onRetirerPlat={retirerPlat}
                    onToggleIngredient={toggleIngredient}
                  />
                </section>
              </article>
            </div>
          ) : (
            <>
              <header className="omf-header">
                <div className="omf-header__logo-container">
                  <p className="omf-header__logo-txt">{MARQUE_DEMO}</p>
                </div>
              </header>

              <section className="omf-banner" aria-label="Bannière des plats faits maison">
                <div className="omf-banner__viewport">
                  {RESTAURANTS.map((item, index) => (
                    <div key={item.slug} className={`omf-banner__slide${index === slide ? " is-active" : ""}`}>
                      <img src={item.carte} alt={item.altCarte} />
                      <button
                        type="button"
                        className="omf-banner__choice"
                        onClick={() => choisirDepuisBanniere(item)}
                      >
                        Choisir {item.nom}
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="omf-banner__ctrl omf-banner__ctrl--prev"
                    aria-label="Diapositive précédente"
                    onClick={() => {
                      setPauseBanner(true);
                      setSlide((current) => (current - 1 + RESTAURANTS.length) % RESTAURANTS.length);
                    }}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="omf-banner__ctrl omf-banner__ctrl--next"
                    aria-label="Diapositive suivante"
                    onClick={() => {
                      setPauseBanner(true);
                      setSlide((current) => (current + 1) % RESTAURANTS.length);
                    }}
                  >
                    ›
                  </button>
                  <div className="omf-banner__indicators">
                    {RESTAURANTS.map((item, index) => (
                      <button
                        key={item.slug}
                        type="button"
                        className={index === slide ? "is-active" : ""}
                        aria-label={`Afficher ${item.nom}`}
                        aria-current={index === slide ? "true" : undefined}
                        onClick={() => {
                          setPauseBanner(true);
                          setSlide(index);
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="omf-banner__status">
                  {choix
                    ? `Choix dans la bannière : ${choix}`
                    : `Faites défiler la bannière, puis choisissez une carte. Affiché : ${RESTAURANTS[slide].nom}.`}
                </p>
              </section>

              <section className="fm-offre fm-reveal" aria-labelledby="offre-titre">
                <p className="fm-kicker">Traiteur à domicile · plats pour tous</p>
                <h1 id="offre-titre" className="fm-offre__title">
                  Des plats faits maison, préparés à domicile
                </h1>
                <p className="fm-offre__text">
                  Cliquez un plat, voyez-le sélectionné, puis ajoutez ou retirez les ingrédients. L’assiette se
                  met à jour tout de suite. Aucune adresse de domicile n’est publiée. Le nom de l’activité et
                  les coordonnées restent à renseigner.
                </p>
                <p className="fm-offre__search">
                  Page pensée pour les personnes qui cherchent des plats faits maison ou un traiteur à domicile.
                  Un site clair aide à être trouvé. Aucune place dans les résultats de recherche n’est promise.
                </p>
                <div className="fm-offre__actions">
                  <a className="omf-btn1" href="#composer">
                    Choisir un plat
                  </a>
                  <a className="fm-appel-btn" href={TEL_HREF}>
                    Appeler {TEL_LABEL}
                  </a>
                </div>
              </section>

              <section className="fm-composer fm-reveal" id="composer" aria-labelledby="composer-titre">
                <p className="fm-kicker">Commande digitale d’exemple</p>
                <h2 id="composer-titre">Choisissez vos plats, puis les ingrédients</h2>
                <p>
                  Cliquez une carte de plat : elle passe à l’état sélectionné. Cliquez ensuite un ingrédient
                  pour l’ajouter ou le retirer. Le récapitulatif se met à jour immédiatement. Ce n’est pas une
                  commande réelle. Les prix restent « prix à renseigner ».
                </p>
                <div className="fm-composer__occasions" role="tablist" aria-label="Occasions d’exemple">
                  {OCCASIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={occasion === item.id}
                      className={occasion === item.id ? "is-active" : ""}
                      onClick={() => changerOccasion(item.id, item.slug)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <ComposerDigital
                  carte={carteOccasion}
                  commande={commande}
                  platActif={platActif}
                  pulse={pulse}
                  onChoisirPlat={(platId) => choisirPlat(platId, carteOccasion)}
                  onRetirerPlat={retirerPlat}
                  onToggleIngredient={toggleIngredient}
                />
              </section>

              <section className="omf-guide fm-reveal" aria-labelledby="fonctionnement-titre">
                <h2 id="fonctionnement-titre" className="omf-guide__title">
                  Comment commander
                </h2>
                <ol className="omf-guide__list">
                  <li className="omf-step">
                    <a className="omf-step__link" href="#composer">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="8" y="2.5" width="8" height="19" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.7" />
                        <circle cx="12" cy="18.2" r="0.8" fill="currentColor" />
                      </svg>
                      Cliquer un plat
                    </a>
                  </li>
                  <li className="omf-step">
                    <a className="omf-step__link" href="#composer">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="5" cy="7" r="1.2" fill="currentColor" />
                        <circle cx="5" cy="12" r="1.2" fill="currentColor" />
                        <circle cx="5" cy="17" r="1.2" fill="currentColor" />
                        <path d="M9 7h10M9 12h10M9 17h10" fill="none" stroke="currentColor" strokeWidth="1.7" />
                      </svg>
                      Ajouter les ingrédients
                    </a>
                  </li>
                  <li className="omf-step">
                    <a className="omf-step__link" href={TEL_HREF}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M7 3h3l1.5 4-2 1.5a12 12 0 0 0 6 6L17 13l4 1.5V18a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                        />
                      </svg>
                      Appeler pour confirmer
                    </a>
                  </li>
                </ol>
              </section>

              <section className="fm-pourtous fm-reveal" aria-labelledby="pourtous-titre">
                <h2 id="pourtous-titre">Des plats pour tous</h2>
                <p>
                  L’activité prépare des plats faits maison pour tous. Choisissez une occasion d’exemple : la
                  carte correspondante s’ouvre dans le compositeur. Aucun nom de client n’est inventé ici.
                </p>
                <div className="fm-pourtous__grid">
                  {OCCASIONS.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`fm-pourtous__card${occasion === item.id ? " is-active" : ""}`}
                      style={{ animationDelay: `${index * 80}ms` }}
                      onClick={() => changerOccasion(item.id, item.slug)}
                    >
                      <span>{item.label}</span>
                      <strong>{RESTAURANTS.find((carte) => carte.slug === item.slug)?.nom}</strong>
                      <em>{item.texte}</em>
                    </button>
                  ))}
                </div>
              </section>

              <section className="fm-moment fm-reveal" id="plats-du-moment" aria-labelledby="moment-titre">
                <h2 id="moment-titre">Plats du moment</h2>
                <p>
                  Exemples de plats faits maison. Cliquez une carte pour la sélectionner dans le compositeur.
                  La carte réelle, les prix et les disponibilités seront mis à jour lorsque l’activité les
                  fournira.
                </p>
                <div className="fm-moment__grid">
                  {PLATS_DU_MOMENT.map((plat, index) => (
                    <button
                      key={plat.nom}
                      type="button"
                      className="fm-moment__card"
                      style={{ animationDelay: `${index * 90}ms` }}
                      onClick={() => choisirDepuisMoment(plat.slug, plat.platId)}
                    >
                      <img src={plat.image} alt="" />
                      <span className="fm-moment__label">{plat.carte}</span>
                      <strong>{plat.nom}</strong>
                      <span>{plat.detail}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="omf-restaurants fm-reveal" id="cartes">
                <h2 className="omf-restaurants__title">Cartes de plats faits maison</h2>
                <div className="omf-cards">
                  {RESTAURANTS.map((item) => (
                    <div key={item.slug} className="omf-card-link">
                      <article
                        className={`omf-card${item.nouveau ? " omf-card--new" : ""}${
                          choix === item.nom ? " omf-card--choisi" : ""
                        }`}
                      >
                        <button
                          type="button"
                          className="omf-card__open"
                          onClick={() => ouvrirRestaurant(item)}
                        >
                          <img className="omf-card__picture" src={item.carte} alt={item.altCarte} />
                          <div className="omf-card__description">
                            <h3 className="omf-card__title">{item.nom}</h3>
                            <p className="omf-card__subtitle">{item.quartier}</p>
                          </div>
                        </button>
                        <HeartIcon
                          liked={Boolean(likes[item.slug])}
                          onToggle={() => toggleLike(item.slug)}
                          label={`Aimer ${item.nom}`}
                        />
                      </article>
                    </div>
                  ))}
                </div>
              </section>

              <section className="omf-gallery-wrap fm-reveal" id="galerie-photo" aria-labelledby="galerie-titre">
                <h2 id="galerie-titre">Galerie</h2>
                <ul className="omf-gallery-tags">
                  {tags.map((tag) => (
                    <li key={tag}>
                      <button
                        type="button"
                        className={filtre === tag ? "is-active" : ""}
                        onClick={() => {
                          setFiltre(tag);
                          setLightbox(null);
                        }}
                      >
                        {tag}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="omf-gallery">
                  {galerieVisible.map((photo, index) => (
                    <button
                      key={`${photo.src}-${photo.alt}`}
                      type="button"
                      className="omf-gallery__item"
                      onClick={() => setLightbox(index)}
                      aria-label={`Agrandir ${photo.alt}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={220}
                        height={220}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: photo.position,
                          display: "block",
                        }}
                      />
                    </button>
                  ))}
                </div>
              </section>

              <section className="fm-infos fm-reveal" aria-labelledby="infos-titre">
                <h2 id="infos-titre">Retrait, livraison et allergènes</h2>
                <div className="fm-infos__grid">
                  <article>
                    <h3>Retrait</h3>
                    <p>Retrait : {COORDONNEES_RESTAURANT.retrait}. Le lieu de retrait n’est pas publié tant qu’il n’est pas fourni.</p>
                  </article>
                  <article>
                    <h3>Livraison</h3>
                    <p>Livraison : {COORDONNEES_RESTAURANT.livraison}. Aucune zone de livraison n’est inventée.</p>
                  </article>
                  <article>
                    <h3>Allergènes</h3>
                    <p>
                      Les allergènes seront indiqués plat par plat lorsque la carte réelle sera fournie. Aucune
                      liste d’allergènes n’est inventée ici. En cas de doute, le visiteur contacte EVLE-Création.
                    </p>
                  </article>
                </div>
              </section>

              <section
                id="coordonnees-restaurant"
                className="omf-coords fm-reveal"
                aria-labelledby="coordonnees-restaurant-titre"
                data-replaceable="coordonnees-restaurant"
              >
                <h2 id="coordonnees-restaurant-titre">Coordonnées de l’activité</h2>
                <p>
                  Bloc remplaçable. Préparation à domicile, plats faits maison. Aucune adresse de domicile,
                  aucun téléphone privé, aucun horaire et aucun nom d’activité n’est inventé ici.
                </p>
                <dl>
                  <div>
                    <dt>Nom de l’activité</dt>
                    <dd>Nom de l’activité : {COORDONNEES_RESTAURANT.nom}</dd>
                  </div>
                  <div>
                    <dt>Préparation</dt>
                    <dd>Préparation : {COORDONNEES_RESTAURANT.preparation}</dd>
                  </div>
                  <div>
                    <dt>Adresse</dt>
                    <dd>Adresse : {COORDONNEES_RESTAURANT.adresse}</dd>
                  </div>
                  <div>
                    <dt>Téléphone de l’activité</dt>
                    <dd>Téléphone de l’activité : {COORDONNEES_RESTAURANT.telephone}</dd>
                  </div>
                  <div>
                    <dt>Horaires</dt>
                    <dd>Horaires : {COORDONNEES_RESTAURANT.horaires}</dd>
                  </div>
                  <div>
                    <dt>Coordonnées GPS</dt>
                    <dd>Coordonnées GPS : {COORDONNEES_RESTAURANT.gps}</dd>
                  </div>
                  <div>
                    <dt>Instagram</dt>
                    <dd>Instagram : {COORDONNEES_RESTAURANT.instagram}</dd>
                  </div>
                  <div>
                    <dt>YouTube</dt>
                    <dd>YouTube : {COORDONNEES_RESTAURANT.youtube}</dd>
                  </div>
                </dl>
              </section>

              <section className="omf-extra fm-reveal" id="commande" aria-labelledby="reservation-titre">
                <h2 id="reservation-titre">Commande d’exemple</h2>
                <p>
                  Démonstration uniquement : ce formulaire n’envoie aucune commande réelle. Pour confirmer,
                  appelez EVLE-Création au 07 46 19 64 09. Retrait et livraison : à préciser.
                </p>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setReservationEnvoyee(true);
                  }}
                >
                  <label>
                    Date souhaitée
                    <input type="date" name="date" required />
                  </label>
                  <label>
                    Heure souhaitée
                    <input type="time" name="heure" required />
                  </label>
                  <label>
                    Nombre de parts
                    <input type="number" name="personnes" min={1} max={20} required />
                  </label>
                  <label>
                    Nom
                    <input type="text" name="nom" required autoComplete="name" />
                  </label>
                  <label>
                    Téléphone
                    <input type="tel" name="telephone" required autoComplete="tel" />
                  </label>
                  <button className="omf-btn1" type="submit">
                    Envoyer la demande d’exemple
                  </button>
                </form>
                {reservationEnvoyee ? (
                  <p>
                    Exemple uniquement : aucune commande n’a été enregistrée. Appelez EVLE-Création au 07 46 19
                    64 09.
                  </p>
                ) : null}
              </section>

              <section className="omf-extra fm-reveal" id="paiement-demonstration" aria-labelledby="paiement-titre">
                <h2 id="paiement-titre">Paiement en ligne d’exemple</h2>
                <p>
                  Zone d’exemple seulement. Le titulaire de l’activité crée lui-même le compte de paiement.
                  Aucun paiement n’est actif sur cette démonstration.
                </p>
                <p>
                  <strong>Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.</strong>
                </p>
                <form
                  className="omf-pay-grid"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setPaiementEnvoye(true);
                  }}
                >
                  <label>
                    Titulaire de la carte
                    <input type="text" name="titulaire" required autoComplete="off" placeholder="Nom d’exemple" />
                  </label>
                  <label>
                    Numéro de carte d’exemple
                    <input
                      type="text"
                      name="carte"
                      required
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="ACCT-000015"
                    />
                  </label>
                  <div className="omf-pay-row">
                    <label>
                      Expiration
                      <input type="text" name="expiration" required autoComplete="off" placeholder="MM/AA" />
                    </label>
                    <label>
                      Cryptogramme
                      <input type="text" name="crypto" required autoComplete="off" placeholder="123" />
                    </label>
                  </div>
                  <button className="omf-btn1" type="submit">
                    Simuler le paiement d’exemple
                  </button>
                </form>
                {paiementEnvoye ? (
                  <p>
                    Démonstration uniquement : aucun paiement n’a été effectué et aucun montant n’a été débité.
                    Contact EVLE-Création : 07 46 19 64 09 · williams@evle-dev.fr.
                  </p>
                ) : null}
              </section>

              <section className="fm-contact fm-reveal" id="contact-activite" aria-labelledby="contact-titre">
                <h2 id="contact-titre">Contact</h2>
                <p>
                  Le contact publié ici est celui d’EVLE-Création, distinct des coordonnées de l’activité.
                  Téléphone de l’activité : à renseigner.
                </p>
                <p>
                  <a href={TEL_HREF}>{TEL_LABEL}</a>
                  {" · "}
                  <a href="mailto:williams@evle-dev.fr">williams@evle-dev.fr</a>
                </p>
                <a className="fm-appel-btn" href={TEL_HREF}>
                  Appeler {TEL_LABEL}
                </a>
              </section>
            </>
          )}

          <div className="omf-footer-omf">
            <div className="omf-footer-omf__inner">
              <h2 className="omf-footer-omf__title">{MARQUE_DEMO}</h2>
              <ul>
                <li>
                  <a href={TEL_HREF}>{TEL_LABEL}</a>
                </li>
                <li>
                  <a href="mailto:williams@evle-dev.fr">williams@evle-dev.fr</a>
                </li>
                <li>
                  <a href="/#tarifs">Tarifs</a>
                </li>
              </ul>
            </div>
          </div>

          {lightbox !== null && galerieVisible[lightbox] ? (
            <div
              className="omf-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Galerie photo"
              onClick={() => setLightbox(null)}
            >
              <div className="omf-lightbox__inner" onClick={(event) => event.stopPropagation()}>
                <img src={galerieVisible[lightbox].src} alt={galerieVisible[lightbox].alt} />
                <button type="button" className="omf-lightbox__close" aria-label="Fermer" onClick={() => setLightbox(null)}>
                  ×
                </button>
                <button
                  type="button"
                  className="omf-lightbox__nav omf-lightbox__nav--prev"
                  aria-label="Photo précédente"
                  onClick={() => setLightbox((lightbox - 1 + galerieVisible.length) % galerieVisible.length)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="omf-lightbox__nav omf-lightbox__nav--next"
                  aria-label="Photo suivante"
                  onClick={() => setLightbox((lightbox + 1) % galerieVisible.length)}
                >
                  ›
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </main>

      <a className="fm-appel-sticky" href={TEL_HREF}>
        <span>Appeler</span>
        <strong>{TEL_LABEL}</strong>
        {nbPlats ? <em>{nbPlats} plat{nbPlats > 1 ? "s" : ""} d’exemple</em> : <em>EVLE-Création</em>}
      </a>

      <Footer />
    </div>
  );
};

export default RestaurantDemoPage;
