import Github from "lucide-react/dist/esm/icons/github";
import Linkedin from "lucide-react/dist/esm/icons/linkedin";
import Mail from "lucide-react/dist/esm/icons/mail";
import { Social } from "./types";

export const POSITIONING = {
  title: "EVLE-Création – Sites mobiles pour plus d’appels, de devis et de ventes",
  promise:
    "J’aide les artisans, commerçants, TPE, PME et formateurs à obtenir plus d’appels, de demandes de devis et de ventes grâce à un site adapté au mobile.",
  draft:
    "J’aide les artisans, commerçants, TPE, PME et formateurs à créer, reprendre et faire évoluer des sites web adaptés au mobile, conçus pour transformer les visites en appels, demandes de devis, inscriptions et ventes. De la création à la maintenance, je garde leur outil numérique fiable et utile à leur activité.",
  means:
    "La création, la reprise, la sécurité et la maintenance sont les moyens d’y parvenir.",
};

export const PERSONAL_INFO = {
  name: "Kouamlan Evle",
  title: POSITIONING.title,
  tagline: POSITIONING.promise,
  email: "williams@evle-dev.fr",
  phone: "07 46 19 64 09",
  phoneHref: "tel:+33746196409",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/KOUAMLAN",
      icon: Github
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/kouamlan-williams-evle-a107ab180",
      icon: Linkedin
    },
    {
      name: "Email",
      url: "mailto:williams@evle-dev.fr",
      icon: Mail
    }
  ] as Social[]
};
