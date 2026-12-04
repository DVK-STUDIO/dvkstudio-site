// Navigation publique de la version hemea. Les autres capacités restent en source.
type Entree = { libelle: string; href: string; badge?: string };
export const navigation: Entree[] = [
  { libelle: "Rénovation", href: "/travaux/" },
  { libelle: "Avant d'acheter", href: "/acquereurs/" },
  { libelle: "Professionnels", href: "/professionnels/" },
  { libelle: "Plans & visuels", href: "/releve-scanner-imapper/" },
  { libelle: "Guides & Conseils", href: "/blog/" },
  { libelle: "À propos", href: "/a-propos/" },
];
