import Github from "lucide-react/dist/esm/icons/github";
import Linkedin from "lucide-react/dist/esm/icons/linkedin";
import Mail from "lucide-react/dist/esm/icons/mail";
import { Social } from "./types";

export const PERSONAL_INFO = {
  name: "Kouamlan Evle",
  title: "EVLE-Création – Création, sécurité et maintenance de plateformes web",
  tagline:
    "Sites professionnels conçus pour faciliter les appels, les demandes de devis et les ventes.",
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
