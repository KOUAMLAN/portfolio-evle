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

      // 3. Projets / portfolio
      if (lower.includes('projet') || lower.includes('portfolio') || lower.includes('site')) {
        resolve(
          "Son portfolio présente plusieurs projets : une application bancaire front-end, " +
          "un site vitrine responsive et ce portfolio React avec un assistant IA. " +
          "Chaque projet met en avant le code propre, l'accessibilité et le responsive."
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
          "Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic ciblé 150 €. " +
          "Chaque tarif indique ce qui est inclus et ce qui ne l’est pas. " +
          "Un beau site et un bon référencement ne suffisent pas. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients. " +
          "Appelez le 07 46 19 64 09 maintenant, ou écrivez à williams@evle-dev.fr."
        );
        return;
      }

      // 6. Contact
      if (lower.includes('contact') || lower.includes('email') || lower.includes('mail') || lower.includes('joindre')) {
        resolve(
          "Appelez le 07 46 19 64 09, ou écrivez à williams@evle-dev.fr. " +
          "On parle de votre site tout de suite."
        );
        return;
      }

      // 7. Question générale
      resolve(
        "Je suis l’assistant d’EVLE-Création. Vous pouvez me poser des questions sur la création, la reprise, " +
        "la sécurité, la maintenance ou les tarifs. Pour un devis, appelez le 07 46 19 64 09."
      );
    }, 1200); // délai réaliste
  });
};