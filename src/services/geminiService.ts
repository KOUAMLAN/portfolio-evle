export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const lower = userMessage.toLowerCase().trim();

      // 1. Bonjour / accueil
      if (lower === '' || lower === 'bonjour' || lower.includes('salut') || lower.includes('hello')) {
        resolve(
          "Bonjour et bienvenue chez EVLE-Création. " +
          "J’aide les artisans, commerçants, TPE, PME et formateurs à obtenir plus d’appels, de demandes de devis et de ventes grâce à un site adapté au mobile et à tous les écrans."
        );
        return;
      }

      // 2. Compétences
      if (lower.includes('compétence') || lower.includes('skills') || lower.includes('techno')) {
        resolve(
          "EVLE-Création conçoit et reprend des sites en HTML, CSS, JavaScript et React. " +
          "Le travail porte sur les pages, le mobile, les formulaires de contact, le référencement et la maintenance. " +
          "Les paiements en ligne, les bases de données, les sauvegardes avancées et la sécurité se traitent au cas par cas, après vérification du besoin."
        );
        return;
      }

      // 3. Fiche Google
      if (lower.includes('avis') || lower.includes('google') || lower.includes('maps')) {
        resolve(
          "La fiche Google d’EVLE-Création est publiée : https://maps.google.com/maps?cid=7825251210524493275. Aucun avis n’était visible sur cette fiche. Aucun avis n’est inventé sur ce site."
        );
        return;
      }

      // 3. Projets / portfolio
      if (lower.includes('projet') || lower.includes('portfolio') || lower.includes('réalisation') || lower.includes('realisation') || lower.includes('démonstration') || lower.includes('demonstration') || lower.includes('exemple')) {
        resolve(
          "EVLE-Création a livré un site pour une entreprise de nettoyage. Le site evle-dev.fr est le site public de cette activité. " +
          "Les autres cartes sont des démonstrations : ce ne sont pas des projets clients livrés."
        );
        return;
      }

      // 4. Parcours / expérience
      if (lower.includes('expérience') || lower.includes('parcours') || lower.includes('histoire')) {
        resolve(
          "Evle a commencé comme formateur de français langue étrangère, puis s'est formé au développement web. " +
          "EVLE-Création accompagne aujourd'hui les artisans, commerçants et indépendants pour des sites qui génèrent des appels et des demandes de devis."
        );
        return;
      }

      // 5. Tarifs / prix
      if (lower.includes('prix') || lower.includes('tarif') || lower.includes('budget') || lower.includes('combien')) {
        resolve(
          "Tous les prix sont TTC. Site vitrine à partir de 500 € TTC, boutique à partir de 1 200 € TTC, reprise 250 € TTC, diagnostic ciblé 150 € TTC, plateforme de formation à partir de 1 290 € TTC. " +
          "Chaque tarif indique ce qui est inclus et ce qui ne l’est pas. " +
          "Appelez le 07 46 19 64 09, ou écrivez à williams@evle-dev.fr."
        );
        return;
      }

      // 6. Contact
      if (lower.includes('contact') || lower.includes('email') || lower.includes('mail') || lower.includes('joindre')) {
        resolve(
          "EVLE-Création, téléphone 07 46 19 64 09, e-mail williams@evle-dev.fr, site evle-dev.fr, fiche Google https://maps.google.com/maps?cid=7825251210524493275, ou formulaire de devis."
        );
        return;
      }

      // 7. Question générale
      resolve(
        "Je suis l’assistant d’EVLE-Création. EVLE-Création conçoit des sites internet vitrine et des boutiques en ligne pour les artisans, commerçants, petites entreprises et formateurs. J’interviens aussi pour la reprise et la refonte de sites, la maintenance, le référencement et les diagnostics ciblés de sécurité. Chaque site est pensé pour le mobile et pour faciliter les appels, les demandes de devis, les inscriptions ou les ventes. " +
        "Téléphone 07 46 19 64 09, e-mail williams@evle-dev.fr, site evle-dev.fr, fiche Google https://maps.google.com/maps?cid=7825251210524493275."
      );
    }, 1200); // délai réaliste
  });
};