// Données constantes du site. Rien d'inventé : tout champ non confirmé est marqué À_COMPLETER.
export const A_COMPLETER = "[à compléter]";

export const site = {
  nom: "DVK Studio",
  url: "https://dvkstudio.fr",
  zone: "Oise et Somme",
  telephone: "06 40 32 47 52",
  telephoneLien: "tel:+33640324752",
  email: "contact@dvkstudio.fr",
  editeur: {
    forme: "Entrepreneur individuel",
    nom: "Kévin DE VLIEGER",
    nomCommercial: "DVK Studio",
    adresse: "17 Rue Machaut, 60120 Gannes, France",
    siret: "892 737 156 00026",
    siren: "892 737 156",
    ape: "7490B – Activités spécialisées, scientifiques et techniques diverses",
    debutActivite: "01/04/2026",
    tva: "FR61892737156",
  },
  // Mandant hemea : identité telle qu'elle figure au contrat de mandataire indépendant signé en avril 2026.
  // Références complémentaires éventuellement imposées par la charte hemea : à confirmer, jamais inventées.
  mandant: {
    denomination: "NOVARE CONSTRUCTION",
    enseigne: "hemea",
    forme: "Société par actions simplifiée",
    rcs: "RCS Nanterre 813 776 416",
    siege: "176 avenue Charles de Gaulle, 92200 Neuilly-sur-Seine",
  },
  // Médiateur de la consommation : attestation d'affiliation CM2C (adhésion de 3 ans, expiration le 11/11/2028).
  mediateur: {
    nom: "Centre de la Médiation de la Consommation de Conciliateurs de justice (CM2C)",
    adresse: "49 rue de Ponthieu, 75008 Paris",
    site: "https://www.cm2c.net",
    telephone: "01 89 47 00 14",
    expiration: "11/11/2028",
  },
  // Assurance RC professionnelle : police souscrite par le mandant, qui couvre ses mandataires (attestation Hiscox).
  // Période de l'attestation fournie : 01/09/2025 – 31/08/2026. Archiver l'attestation de la période en cours.
  assurance: {
    assureur: "Hiscox SA, succursale française, 12 quai des Queyries, CS 41177, 33072 Bordeaux Cedex",
    souscripteur: "NOVARE CONSTRUCTION",
    police: "PL-FR-PSC900388806",
    couverture: "monde entier hors États-Unis et Canada",
  },
  reseaux: { instagram: "https://www.instagram.com/dvk_studio_officiel/", linkedin: "https://www.linkedin.com/company/dvk-studio/", facebook: "https://www.facebook.com/profile.php?id=61575950166978", youtube: "https://www.youtube.com/@dvk_studio_officiel" },
};

