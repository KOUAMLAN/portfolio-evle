import React, { useEffect, useState } from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import Contact from "./Contact";
import Footer from "./Footer";

const MENU = [
  { nom: "Thiéboudienne", detail: "Riz au poisson, légumes et sauce tomate", prix: "16 €" },
  { nom: "Mafé", detail: "Sauce arachide, viande ou légumes", prix: "15 €" },
  { nom: "Yassa au poulet", detail: "Oignons, citron et riz", prix: "14 €" },
  { nom: "Alloco", detail: "Bananes plantain frites", prix: "6 €" },
  { nom: "Pastels", detail: "Beignets farcis, sauce tomate", prix: "7 €" },
  { nom: "Bissap", detail: "Jus d’hibiscus", prix: "4 €" },
];

const HORAIRES = [
  { jour: "Lundi", horaire: "Fermé" },
  { jour: "Mardi – samedi", horaire: "12 h–14 h · 19 h–22 h" },
  { jour: "Dimanche", horaire: "12 h–15 h" },
];

const GALERIE = [
  {
    src: "/image/carte-restaurant-reel.jpg",
    alt: "Plat servi, illustration de la démonstration Saveurs d’Afrique",
  },
  {
    src: "/demos/metiers/restaurant/assets/images/photo-reelle.jpg",
    alt: "Assiette de restaurant, photo d’illustration de la démonstration",
  },
  {
    src: "/demos/metiers/restaurant/assets/images/restaurants/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg",
    alt: "Entrée dressée, photo d’illustration de la démonstration",
  },
  {
    src: "/demos/metiers/restaurant/assets/images/restaurants/stil-u2Lp8tXIcjw-unsplash.jpg",
    alt: "Plat du jour, photo d’illustration de la démonstration",
  },
  {
    src: "/demos/metiers/restaurant/assets/images/restaurants/toa-heftiba-DQKerTsQwi0-unsplash.jpg",
    alt: "Dessert, photo d’illustration de la démonstration",
  },
  {
    src: "/demos/metiers/restaurant/assets/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg",
    alt: "Table de restaurant, photo d’illustration de la démonstration",
  },
];

const DEFILE = [
  { id: "thieboudienne", label: "Thiéboudienne", cible: "carte-exemple" },
  { id: "mafe", label: "Mafé", cible: "carte-exemple" },
  { id: "yassa", label: "Yassa au poulet", cible: "carte-exemple" },
  { id: "alloco", label: "Alloco", cible: "carte-exemple" },
  { id: "galerie", label: "Galerie photo", cible: "galerie-photo" },
  { id: "videos", label: "Vidéos", cible: "videos-restaurant" },
  { id: "horaires", label: "Horaires", cible: "horaires-exemple" },
  { id: "reserver", label: "Réserver", cible: "reservation-demonstration" },
  { id: "paiement", label: "Paiement", cible: "paiement-demonstration" },
];

const RestaurantDemoPage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  const [choix, setChoix] = useState("");
  const [reseau, setReseau] = useState<"instagram" | "youtube" | "">("");
  const [reservationEnvoyee, setReservationEnvoyee] = useState(false);
  const [panier, setPanier] = useState<string[]>([]);

  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
  }, []);

  const choisir = (label: string, cible: string) => {
    setChoix(label);
    document.getElementById(cible)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const piste = [...DEFILE, ...DEFILE];

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans">
      <main id="contenu" className="flex-1">
        <article className="pt-32 pb-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="mb-4">
              <a href="/" className="text-primary font-semibold underline">
                Retour à l’accueil
              </a>
            </p>
            <p className="inline-flex rounded-full bg-[#f3f0ff] text-[#4c1d95] text-sm font-semibold px-3 py-1 mb-4">
              Démonstration / exemple — pas un site client livré
            </p>
            <p className="text-sm font-semibold text-primary mb-4">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-4 leading-tight">
              {page.heading}
            </h1>
            <p className="text-lg font-semibold text-secondary mb-6">
              Restauration africaine
            </p>
          </div>

          <div className="resto-defile mb-8" aria-label="Bannière défilante : choisir un plat ou une section">
            <div className="resto-defile-piste">
              {piste.map((item, index) => (
                <button
                  key={`${item.id}-${index}`}
                  type="button"
                  className="resto-defile-choix"
                  onClick={() => choisir(item.label, item.cible)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          {choix ? (
            <p className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-600 mb-8">
              Choix dans la bannière : {choix}
            </p>
          ) : (
            <p className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-600 mb-8">
              Faites défiler la bannière, puis touchez un plat ou une section.
            </p>
          )}

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {page.image ? (
              <img
                src={page.image}
                alt={page.imageAlt || page.heading}
                width={800}
                height={450}
                className="w-full aspect-[16/9] object-cover rounded-3xl border-4 border-white shadow-xl mb-8"
              />
            ) : null}
            {page.intro ? (
              <p className="text-lg text-gray-600 leading-8 mb-10">{page.intro}</p>
            ) : null}

            <section className="mb-12" aria-labelledby="carte-exemple">
              <h2 id="carte-exemple" className="text-2xl font-heading font-bold text-secondary mb-4">
                Carte d’exemple
              </h2>
              <p className="text-gray-600 leading-8 mb-6">
                La carte d’exemple de Saveurs d’Afrique présente une restauration africaine.
                Ces plats servent uniquement à montrer comment un restaurant peut afficher son menu.
                Ils ne correspondent pas à une carte réelle.
              </p>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {MENU.map((plat) => (
                  <li
                    key={plat.nom}
                    className={`rounded-2xl p-4 ${choix === plat.nom ? "bg-[#f3f0ff] ring-2 ring-primary" : "bg-[#f7f7f8]"}`}
                  >
                    <p className="font-heading font-bold text-secondary">{plat.nom}</p>
                    <p className="text-gray-600 text-sm mt-1">{plat.detail}</p>
                    <p className="text-sm font-semibold text-secondary mt-2">Prix d’exemple : {plat.prix}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-12" aria-labelledby="galerie-photo">
              <h2 id="galerie-photo" className="text-2xl font-heading font-bold text-secondary mb-4">
                Galerie photo
              </h2>
              <p className="text-gray-600 leading-8 mb-6">
                Cette galerie montre où placer les photos du restaurant. Les images ci-dessous sont des
                illustrations déjà présentes dans le projet. Elles ne sont pas les photos d’un restaurant client.
              </p>
              <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {GALERIE.map((photo) => (
                  <li key={photo.src} className="overflow-hidden rounded-2xl bg-[#f7f7f8]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={640}
                      height={420}
                      className="w-full aspect-[4/3] object-cover"
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-12" aria-labelledby="videos-restaurant">
              <h2 id="videos-restaurant" className="text-2xl font-heading font-bold text-secondary mb-4">
                Vidéos Instagram et YouTube
              </h2>
              <p className="text-gray-600 leading-8 mb-6">
                Cet espace accueille les vidéos du restaurant. Les boutons Instagram et YouTube
                ouvriront les comptes du restaurant sur un vrai site. Aucun compte n’est inventé dans cette démonstration.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div className="rounded-2xl bg-[#1a1a1a] text-white min-h-[10rem] flex items-center justify-center p-6 text-center">
                  Emplacement vidéo Instagram
                </div>
                <div className="rounded-2xl bg-[#1a1a1a] text-white min-h-[10rem] flex items-center justify-center p-6 text-center">
                  Emplacement vidéo YouTube
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <button
                  type="button"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-gray-200 font-semibold text-secondary"
                  onClick={() => setReseau("instagram")}
                >
                  Instagram
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-gray-200 font-semibold text-secondary"
                  onClick={() => setReseau("youtube")}
                >
                  YouTube
                </button>
              </div>
              {reseau === "instagram" ? (
                <p className="text-gray-600 leading-8 mt-4">
                  Bouton Instagram d’exemple. Sur un vrai site, ce lien ouvre le compte Instagram du restaurant.
                </p>
              ) : null}
              {reseau === "youtube" ? (
                <p className="text-gray-600 leading-8 mt-4">
                  Bouton YouTube d’exemple. Sur un vrai site, ce lien ouvre la chaîne YouTube du restaurant.
                </p>
              ) : null}
            </section>

            <section className="mb-12" aria-labelledby="horaires-exemple">
              <h2 id="horaires-exemple" className="text-2xl font-heading font-bold text-secondary mb-4">
                Horaires d’exemple
              </h2>
              <p className="text-gray-600 leading-8 mb-6">
                Ces horaires illustrent l’affichage. Ils ne sont pas ceux d’un restaurant ouvert au public.
                Aucune adresse de rue n’est indiquée.
              </p>
              <ul className="space-y-2">
                {HORAIRES.map((ligne) => (
                  <li
                    key={ligne.jour}
                    className="flex justify-between gap-4 rounded-2xl bg-[#f7f7f8] px-4 py-3 text-secondary"
                  >
                    <span className="font-semibold">{ligne.jour}</span>
                    <span>{ligne.horaire}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-12" aria-labelledby="reservation-demonstration">
              <h2 id="reservation-demonstration" className="text-2xl font-heading font-bold text-secondary mb-4">
                Réservation d’exemple
              </h2>
              <p className="text-gray-600 leading-8 mb-6">
                Démonstration uniquement : ce formulaire ne réserve aucune table dans un restaurant réel.
                Pour confirmer, appelez EVLE-Création au 07 46 19 64 09.
                Une vraie réservation de restaurant se met en place dans le devis.
              </p>
              <form
                className="grid sm:grid-cols-2 gap-4 mb-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setReservationEnvoyee(true);
                }}
              >
                <label className="block text-sm font-semibold text-secondary">
                  Date
                  <input
                    type="date"
                    name="date"
                    required
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-secondary">
                  Heure
                  <input
                    type="time"
                    name="heure"
                    required
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-secondary">
                  Nombre de personnes
                  <input
                    type="number"
                    name="personnes"
                    min={1}
                    max={12}
                    required
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-secondary">
                  Nom
                  <input
                    type="text"
                    name="nom"
                    required
                    autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-secondary sm:col-span-2">
                  Téléphone
                  <input
                    type="tel"
                    name="telephone"
                    required
                    autoComplete="tel"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 font-normal"
                  />
                </label>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
                  >
                    Envoyer la demande d’exemple
                  </button>
                </div>
              </form>
              {reservationEnvoyee ? (
                <p className="text-gray-600 leading-8 mb-6">
                  Exemple uniquement : aucune table n’a été réservée. Appelez EVLE-Création au 07 46 19 64 09
                  pour confirmer, ou demandez une vraie réservation dans le devis.
                </p>
              ) : null}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3" id="reserver-appeler">
                <a
                  href="tel:+33746196409"
                  className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
                >
                  Appeler EVLE-Création 07 46 19 64 09
                </a>
                <a
                  href="mailto:williams@evle-dev.fr"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-gray-200 font-semibold text-secondary"
                >
                  Écrire à williams@evle-dev.fr
                </a>
              </div>
            </section>

            <section className="mb-12" aria-labelledby="paiement-demonstration">
              <h2 id="paiement-demonstration" className="text-2xl font-heading font-bold text-secondary mb-4">
                Paiement en ligne d’exemple
              </h2>
              <p className="text-gray-600 leading-8 mb-4">
                Zone d’exemple seulement. Le propriétaire du restaurant crée lui-même le compte de paiement.
                Aucun paiement n’est actif sur cette démonstration.
              </p>
              <p className="text-gray-700 leading-8 font-semibold mb-6">
                Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.
              </p>
              <ul className="space-y-2 mb-4">
                {MENU.map((plat) => {
                  const ajoute = panier.includes(plat.nom);
                  return (
                    <li
                      key={plat.nom}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f7f7f8] px-4 py-3"
                    >
                      <span>
                        <span className="font-semibold text-secondary">{plat.nom}</span>
                        <span className="text-gray-600"> · prix d’exemple {plat.prix}</span>
                      </span>
                      <button
                        type="button"
                        className="px-4 py-2 rounded-full border border-gray-200 font-semibold text-sm"
                        onClick={() =>
                          setPanier((actuel) =>
                            ajoute ? actuel.filter((nom) => nom !== plat.nom) : [...actuel, plat.nom]
                          )
                        }
                      >
                        {ajoute ? "Retirer" : "Ajouter"}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="text-gray-600 mb-4">
                {panier.length
                  ? `Sélection d’exemple : ${panier.join(", ")}.`
                  : "Les plats ci-dessus montrent seulement où un paiement pourrait apparaître."}
              </p>
              <p className="text-gray-600 leading-8">
                Aucun paiement n’est proposé ici. Sur un vrai site, le propriétaire crée lui-même
                le compte de paiement, et seulement si le paiement figure au devis.
              </p>
            </section>

            {page.sections
              ?.filter((section) =>
                ["Lecture sur mobile", "Accès et mots de passe", "Création de site internet pour un restaurant"].includes(
                  section.heading
                )
              )
              .map((section) => (
                <section key={section.heading} className="mb-12">
                  <h2 className="text-2xl font-heading font-bold text-secondary mb-4">{section.heading}</h2>
                  <p className="text-gray-600 leading-8">{section.text}</p>
                </section>
              ))}

            {page.closingSections?.map((section) => (
              <section key={section.heading} className="mb-12">
                <h2 className="text-2xl font-heading font-bold text-secondary mb-4">{section.heading}</h2>
                <p className="text-gray-600 leading-8">
                  {section.text}{" "}
                  <a href="mailto:williams@evle-dev.fr" className="text-primary font-semibold underline">
                    williams@evle-dev.fr
                  </a>
                  {" · "}
                  <a href="tel:+33746196409" className="text-primary font-semibold underline">
                    07 46 19 64 09
                  </a>
                  .
                </p>
              </section>
            ))}

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
              <a
                href="#devis"
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold whitespace-nowrap"
              >
                Demander un site restaurant
              </a>
            </div>
          </div>
        </article>
        <Contact compact showDiagnostic={false} />
      </main>
      <Footer />
    </div>
  );
};

export default RestaurantDemoPage;
