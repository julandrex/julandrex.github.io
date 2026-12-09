/*
 * Réglages du site, à remplir une fois. Rien d'autre à modifier dans le code.
 *
 * Paiement par carte ou domiciliation SEPA : créer un « Payment Link » par formule dans Stripe
 * (Produits > Liens de paiement, abonnement mensuel ou annuel, TVA selon votre statut) et coller
 * l'adresse https://buy.stripe.com/... ci-dessous. Tant qu'un lien est vide, le bouton propose
 * le paiement sur facture (virement), qui marche sans aucun compte.
 * Dans Stripe, régler la page de confirmation sur : <adresse du site>/merci.html
 */
window.JLX_CONFIG = {
  contactEmail: 'sorcegiuseppepro@gmail.com',

  // Demandes de démonstration : envoyées au serveur, qui les enregistre et prévient Julandrex par e-mail.
  demoUrl: 'https://zzqbcjtrtisexyokezaq.supabase.co/functions/v1/commandes',

  // Formules : bornes en nombre de médecins actifs, prix mensuel HTVA en euros.
  formules: [
    { id: 'petit',     nom: 'Service de 1 à 14 médecins',  max: 14, prix: 100 },
    { id: 'moyen',     nom: 'Service de 15 à 39 médecins', max: 39, prix: 180 },
    { id: 'grand',     nom: 'Service de 40 à 79 médecins', max: 79, prix: 290 },
    { id: 'tresgrand', nom: 'Service de 80 à 99 médecins', max: 99, prix: 410 }         // annuel (10 mois) : 4 100 € HTVA = 4 961 € TVAC (TVA 21 %)
    // À partir de 100 médecins : sur devis
  ],
  moisOffertsAnnuel: 2,      // paiement annuel : 12 mois pour le prix de 10
  miseEnRoute: 600,          // offerte avec un engagement de 12 mois
  tauxPrestation: 70,        // €/h, travaux hors abonnement

  stripe: {
    petit_mensuel: '', petit_annuel: '',
    moyen_mensuel: '', moyen_annuel: '',
    grand_mensuel: '', grand_annuel: ''
  },

  // Virement : affiché sur la page de commande quand il est rempli.
  virement: { titulaire: '', iban: '', bic: '' }
};
