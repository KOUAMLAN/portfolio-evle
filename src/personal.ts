import Github from "lucide-react/dist/esm/icons/github";
import Linkedin from "lucide-react/dist/esm/icons/linkedin";
import Mail from "lucide-react/dist/esm/icons/mail";
import { Social } from "./types";

export const PERSONAL_INFO = {
  name: "Kouamlan Evle",
  title: "EVLE-Création – Création, sécurité et maintenance de plateformes web",
  tagline:
    "Sites professionnels conçus pour faciliter les appels, les demandes de devis et les ventes.",
  email: "evlekouamlanwilliams@yahoo.fr",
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
      url: "mailto:evlekouamlanwilliams@yahoo.fr",
      icon: Mail
    }
  ] as Social[]
};
