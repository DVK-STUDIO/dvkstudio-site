// Pages locales (Beauvais, Compiègne, Creil, Amiens, Clermont). Chaque fait local est relié à sa source officielle,
// vérifiée le 5 décembre 2026 (Beauvais : PLUi-HM revérifié le 9 décembre 2026 ; Clermont : vérifié le 16 décembre 2026). À revérifier dans la routine hebdomadaire des articles.
export interface Source { titre: string; url: string; }
export interface Ville {
  slug: string;
  nom: string;
  departement: "Oise (60)" | "Somme (80)";
  interco: string;
  titre: string;
  description: string;
  h1: string;
  chapo: string;
  urbanisme: { titre: string; paragraphes: string[] };
  patrimoine: { titre: string; paragraphes: string[] };
  franceRenov: string[];
  guides: { titre: string; href: string }[];
  faq: { q: string; r: string }[];
  sources: Source[];
  majLe: string;
}

const ABF: Source = { titre: "Ministère de la Culture : réaliser des travaux en abords d'un monument historique", url: "https://www.culture.gouv.fr/Thematiques/Monuments-Sites/Interventions-demarches/Realiser-des-travaux-en-abords-d-un-monument-historique" };
const ATLAS: Source = { titre: "Atlas des patrimoines (ministère de la Culture)", url: "https://atlas.patrimoines.culture.fr/" };
const GPU: Source = { titre: "Géoportail de l'urbanisme", url: "https://www.geoportail-urbanisme.gouv.fr/" };
const FRANCE_RENOV: Source = { titre: "Service-Public.fr : contacter un conseiller France Rénov'", url: "https://www.service-public.gouv.fr/particuliers/actualites/A17762" };
const ADIL60: Source = { titre: "ADIL de l'Oise : le conseil France Rénov' dans l'Oise", url: "https://www.anil.org/adil-60/notre-expertise/france-renov/" };

const guidesCommuns = [
  { titre: "Des travaux au printemps ? Les démarches d'urbanisme à lancer dès l'hiver", href: "/blog/autorisation-urbanisme-travaux-printemps-oise-somme/" },
  { titre: "Réserve pour imprévus : le poste qui protège votre budget", href: "/blog/reserve-imprevus-budget-travaux-renovation/" },
];

export const villes: Ville[] = [
  {
    slug: "beauvais",
    nom: "Beauvais",
    departement: "Oise (60)",
    interco: "Agglomération du Beauvaisis",
    titre: "Rénovation à Beauvais : préparer vos travaux",
    description: "Rénover une maison ou un appartement à Beauvais : cadrage, budget indicatif et entreprises labellisées hemea, avec les démarches locales à connaître.",
    h1: "Préparer une rénovation à Beauvais.",
    chapo: "Achat d'une maison à rénover, rénovation énergétique ou réagencement : à Beauvais comme dans le reste du Beauvaisis, un projet bien préparé commence par les règles du terrain et un budget dont les hypothèses sont claires.",
    urbanisme: {
      titre: "Un PLUi-HM à l'échelle de l'agglomération depuis décembre 2025",
      paragraphes: [
        "Le conseil communautaire de l'Agglomération du Beauvaisis a approuvé le 11 décembre 2025 son plan local d'urbanisme intercommunal valant programme local de l'habitat et plan de mobilité (PLUi-HM), qui couvre ses 53 communes.",
        "Le document évolue déjà : deux premières modifications ont été engagées en 2026. La modification n° 2 (notamment une règle de hauteur dans certaines zones de Beauvais et la liste des emplacements réservés) fait l'objet d'une participation du public par voie électronique du 14 décembre 2026 au 18 janvier 2027. Avant de déposer une déclaration préalable ou un permis, vérifiez le règlement applicable à votre parcelle sur le site du PLUi-HM ou sur le Géoportail de l'urbanisme.",
      ],
    },
    patrimoine: {
      titre: "Près d'un monument historique, l'avis de l'ABF compte",
      paragraphes: [
        "Beauvais compte plusieurs monuments historiques. Dans leurs abords, les travaux qui modifient l'aspect extérieur d'un bâtiment (façade, toiture, menuiseries) demandent l'accord de l'architecte des Bâtiments de France.",
        "L'Atlas des patrimoines indique en quelques secondes si une adresse est concernée. Mieux vaut le savoir avant de choisir des fenêtres ou une isolation par l'extérieur.",
      ],
    },
    franceRenov: [
      "Dans l'Oise, le conseil France Rénov' est assuré par l'ADIL de l'Oise, dont le siège est à Beauvais, 17 rue Jean Racine. Les rendez-vous se prennent par téléphone (03 44 48 61 30) ou en ligne.",
      "Ce conseil public et gratuit vous aide à repérer les aides mobilisables. Mon rôle est complémentaire : cadrer le projet, estimer une enveloppe et consulter des entreprises labellisées hemea.",
    ],
    guides: [
      { titre: "Rénover une maison ancienne dans l'Oise et la Somme : prix et aides", href: "/blog/renover-maison-ancienne-oise-somme-guide-2026/" },
      { titre: "Visiter une maison ancienne : ce qu'il faut vérifier", href: "/blog/premiere-visite-maison-ancienne-oise-somme/" },
      ...guidesCommuns,
    ],
    faq: [
      { q: "Intervenez-vous à Beauvais et dans les communes du Beauvaisis ?", r: "Oui. Je suis basé à Gannes, dans l'Oise, et j'accompagne les projets à Beauvais comme dans le reste de l'Oise et de la Somme." },
      { q: "Quel règlement d'urbanisme s'applique à mon projet à Beauvais ?", r: "Le PLUi-HM de l'Agglomération du Beauvaisis, approuvé le 11 décembre 2025, dans sa version en vigueur à la date de votre dépôt. Des modifications sont en cours : vérifiez le règlement de votre zone sur le site du PLUi-HM ou sur le Géoportail de l'urbanisme." },
      { q: "Faut-il passer par France Rénov' en plus de vous ?", r: "C'est conseillé si vous visez des aides à la rénovation énergétique. Le conseil France Rénov' est public et gratuit ; mon accompagnement porte sur le cadrage, le budget et la consultation d'entreprises." },
    ],
    sources: [
      { titre: "Agglomération du Beauvaisis : approbation du PLUi-HM le 11 décembre 2025 (vérifié le 9 décembre 2026)", url: "https://plui.beauvaisis.fr/approbation-a-lunanimite-du-plui-hm-du-beauvaisis/" },
      { titre: "Géoportail de l'urbanisme : délibération d'approbation du PLUi-HM (11 décembre 2025)", url: "https://data.geopf.fr/annexes/gpu/documents/DU_200067999/0b766da00c0320a95a5cb88b8c946481/200067999_procedure_20251211.pdf" },
      { titre: "Agglomération du Beauvaisis : engagement des modifications n° 1 et 2 du PLUi-HM (vérifié le 9 décembre 2026)", url: "https://plui.beauvaisis.fr/engagement-des-modifications-1-et-2-du-plui-hm/" },
      ADIL60, ABF, ATLAS, GPU, FRANCE_RENOV,
    ],
    majLe: "2026-12-09",
  },
  {
    slug: "compiegne",
    nom: "Compiègne",
    departement: "Oise (60)",
    interco: "Agglomération de la Région de Compiègne",
    titre: "Rénovation à Compiègne : préparer vos travaux",
    description: "Rénover à Compiègne : centre-ville protégé, avis de l'ABF, aides locales. Cadrage, budget indicatif et entreprises labellisées hemea.",
    h1: "Préparer une rénovation à Compiègne.",
    chapo: "À Compiègne, une grande partie du centre-ville est protégée. Pour une façade, une toiture ou des menuiseries, les règles patrimoniales se regardent avant le devis, pas après.",
    urbanisme: {
      titre: "Un centre-ville protégé à double titre",
      paragraphes: [
        "Le centre urbain de Compiègne est un site inscrit. Il est aussi couvert par la ZPPAUP de Compiègne, créée le 24 avril 2006, devenue site patrimonial remarquable avec la loi du 7 juillet 2016. Quand les deux protections se superposent, c'est le règlement de la ZPPAUP qui s'applique.",
        "Dans un site patrimonial remarquable, la plupart des travaux extérieurs sont soumis à l'accord de l'architecte des Bâtiments de France. Le délai d'instruction d'une déclaration préalable y est de deux mois.",
      ],
    },
    patrimoine: {
      titre: "Ce que cela change pour votre projet",
      paragraphes: [
        "La commune compte plus de 40 monuments historiques classés ou inscrits. Matériaux, teintes, forme des fenêtres, isolation par l'extérieur : ces choix se valident tôt, avec les règles du secteur.",
        "L'Atlas des patrimoines montre si votre adresse est dans le périmètre. L'unité départementale de l'architecture et du patrimoine peut être consultée en amont sur une esquisse.",
      ],
    },
    franceRenov: [
      "Un espace conseil France Rénov' est installé à Compiègne, 6 quai de la République. Dans tout l'Oise, le conseil France Rénov' est déployé par l'ADIL de l'Oise.",
      "L'Agglomération de la Région de Compiègne a reconduit en 2026 ses dispositifs d'aide à l'amélioration de l'habitat, en complément des aides de l'Anah : renseignez-vous avant de signer un devis.",
    ],
    guides: [
      { titre: "Rénover une maison ancienne dans l'Oise et la Somme : prix et aides", href: "/blog/renover-maison-ancienne-oise-somme-guide-2026/" },
      { titre: "Remplacer sa chaudière par une pompe à chaleur : aides et démarches", href: "/blog/remplacement-chauffage-pompe-a-chaleur-aides-oise-somme/" },
      ...guidesCommuns,
    ],
    faq: [
      { q: "Mon logement est dans le centre de Compiègne : quelles autorisations prévoir ?", r: "S'il est dans le site patrimonial remarquable, la plupart des travaux extérieurs passent par une autorisation soumise à l'accord de l'architecte des Bâtiments de France. Vérifiez votre adresse sur l'Atlas des patrimoines avant de demander des devis." },
      { q: "Peut-on isoler par l'extérieur dans le centre de Compiègne ?", r: "Cela dépend du règlement du secteur et de l'avis de l'architecte des Bâtiments de France. C'est un point à poser avant de comparer des solutions, car il change le type de travaux et le budget." },
      { q: "Intervenez-vous dans les communes de l'agglomération ?", r: "Oui. J'accompagne les projets à Compiègne comme dans le reste de l'Oise et de la Somme." },
    ],
    sources: [
      { titre: "Préfecture de l'Oise : fiche du site inscrit « Centre urbain de Compiègne » (ZPPAUP du 24/04/2006)", url: "https://www.oise.gouv.fr/contenu/telechargement/69024/418663/file/Chap%20II%20-Annexe%2002%20-%20Centre%20urbain%20de%20Compi%C3%A8gne.pdf" },
      { titre: "Sites & Cités remarquables : repères sur la loi LCAP du 7 juillet 2016", url: "https://sites-cites.fr/app/uploads/2020/12/Reperes-loi-LCAP-promulguee-7-juillet-2016-JO-du-8-juillet.pdf" },
      { titre: "Ministère de la Culture : réaliser des travaux dans un site patrimonial remarquable", url: "https://www.culture.gouv.fr/Thematiques/Monuments-Sites/Interventions-demarches/Travaux-sur-un-objet-un-immeuble-un-espace/Realiser-des-travaux-dans-un-site-patrimonial-remarquable" },
      { titre: "Ministère de la Culture : délais d'instruction en espace protégé", url: "https://www.culture.gouv.fr/catalogue-des-demarches-et-subventions/mes-travaux-en-site-protege/foire-aux-questions" },
      { titre: "Annuaire de l'administration : espace conseil France Rénov' de Compiègne", url: "https://www.pour-les-personnes-agees.gouv.fr/annuaire-france-renov/oise-60" },
      { titre: "La Gazette France : l'ARC reconduit ses aides à l'amélioration de l'habitat en 2026", url: "https://www.lagazettefrance.fr/article/compiegne-la-ville-reconduit-ses-dispositifs-d-aide-a-l-amelioration-de-l-habitat" },
      ADIL60, ATLAS, FRANCE_RENOV,
    ],
    majLe: "2026-12-05",
  },
  {
    slug: "creil",
    nom: "Creil",
    departement: "Oise (60)",
    interco: "Agglomération Creil Sud Oise",
    titre: "Rénovation à Creil : préparer vos travaux",
    description: "Rénover à Creil : PLU communal, sous-sol à vérifier en centre-ville, conseil France Rénov'. Cadrage, budget indicatif et entreprises hemea.",
    h1: "Préparer une rénovation à Creil.",
    chapo: "À Creil, certains projets demandent de regarder sous les pieds avant de regarder les devis. Extension, sous-sol, reprise de structure : le terrain fait partie du cadrage.",
    urbanisme: {
      titre: "Un PLU communal, régulièrement modifié",
      paragraphes: [
        "Creil dispose de son propre plan local d'urbanisme, approuvé en décembre 2018 puis modifié à plusieurs reprises. La commune fait partie de l'Agglomération Creil Sud Oise depuis le 1er janvier 2017.",
        "Le règlement applicable est celui en vigueur à la date de votre dépôt : il se consulte sur le site de la ville et sur le Géoportail de l'urbanisme.",
      ],
    },
    patrimoine: {
      titre: "Cavités et mouvements de terrain : un point à vérifier",
      paragraphes: [
        "Le rapport de présentation du PLU de Creil indique que les cavités et les mouvements de terrain (glissements, éboulements, effondrements) se concentrent dans le centre-ville, au sud de l'Oise.",
        "Pour une extension, un terrassement ou une reprise de structure dans ce secteur, une étude de sol peut être nécessaire avant tout budget. Je le signale dès le cadrage : aucune enveloppe n'est avancée sans cette vérification.",
      ],
    },
    franceRenov: [
      "Dans l'Oise, le conseil France Rénov' est déployé par l'ADIL de l'Oise. Les rendez-vous se prennent auprès de son siège à Beauvais (03 44 48 61 30) ou en ligne, pour un conseil public et gratuit.",
      "Vous pouvez aussi joindre un conseiller France Rénov' au 0 808 800 700, du lundi au vendredi.",
    ],
    guides: [
      { titre: "Abattre une cloison, ouvrir sa cuisine : mur porteur ou non", href: "/blog/abattre-cloison-ouvrir-cuisine-mur-porteur/" },
      { titre: "Visiter une maison ancienne : ce qu'il faut vérifier", href: "/blog/premiere-visite-maison-ancienne-oise-somme/" },
      ...guidesCommuns,
    ],
    faq: [
      { q: "Mon terrain est dans le centre de Creil : faut-il une étude de sol ?", r: "Pour une extension, un terrassement ou une reprise de structure, c'est à envisager : le PLU signale des cavités et des mouvements de terrain dans le centre-ville au sud de l'Oise. Le besoin se précise au cadrage, avant tout budget." },
      { q: "Quel document d'urbanisme s'applique à Creil ?", r: "Le PLU de la ville de Creil, dans sa version en vigueur à la date de votre dépôt. Il se consulte sur le site de la ville et sur le Géoportail de l'urbanisme." },
      { q: "Intervenez-vous dans les communes de l'Agglomération Creil Sud Oise ?", r: "Oui. J'accompagne les projets à Creil comme dans le reste de l'Oise et de la Somme." },
    ],
    sources: [
      { titre: "Ville de Creil : règlement du PLU (approuvé le 10 décembre 2018, modifications)", url: "https://www.creil.fr/files/2024/URBANISME/2-Reglement-PLU-Creil.pdf" },
      { titre: "Ville de Creil : additif au rapport de présentation du PLU (cavités et mouvements de terrain)", url: "https://www.creil.fr/files/Creil-quotidien/urbanisme/plu/7.rapport-de-presentation_additif-MS-n5.pdf" },
      { titre: "Préfecture de l'Oise : présentation de la commune de Creil (ACSO depuis le 1er janvier 2017)", url: "https://www.oise.gouv.fr/contenu/telechargement/81676/595696/file/Rapport.pdf" },
      ADIL60, FRANCE_RENOV, GPU,
    ],
    majLe: "2026-12-05",
  },
  {
    slug: "amiens",
    nom: "Amiens",
    departement: "Somme (80)",
    interco: "Amiens Métropole",
    titre: "Rénovation à Amiens : préparer vos travaux",
    description: "Rénover une maison à Amiens : nouveau PLU, secteurs protégés, conseil France Rénov'. Cadrage, budget indicatif et entreprises hemea.",
    h1: "Préparer une rénovation à Amiens.",
    chapo: "Maison amiénoise, appartement ou achat à rénover : à Amiens, le projet se prépare avec le nouveau PLU de la ville et, selon l'adresse, les règles patrimoniales.",
    urbanisme: {
      titre: "Un nouveau PLU depuis décembre 2025",
      paragraphes: [
        "Le conseil municipal d'Amiens a adopté un nouveau plan local d'urbanisme le 11 décembre 2025. Il remplace le PLU approuvé en 2006.",
        "Si vous aviez préparé un projet avec l'ancien règlement, relisez les règles de votre zone avant de déposer : hauteurs, emprise, aspect extérieur ou stationnement peuvent avoir changé.",
      ],
    },
    patrimoine: {
      titre: "Façades et toitures : vérifiez votre adresse",
      paragraphes: [
        "Plusieurs secteurs d'Amiens sont protégés au titre des sites ou des abords de monuments historiques. Dans ces périmètres, les travaux qui modifient l'aspect extérieur demandent l'avis ou l'accord de l'architecte des Bâtiments de France.",
        "L'Atlas des patrimoines indique si votre adresse est concernée. Le guide sur la maison amiénoise détaille les points de vigilance propres à ce type de maison.",
      ],
    },
    franceRenov: [
      "À Amiens, un espace conseil France Rénov' accueille le public au 93 rue du Hocquet (03 22 97 40 40). Le conseil y est public et gratuit.",
      "Mon rôle est complémentaire : cadrer le projet, estimer une enveloppe et consulter des entreprises labellisées hemea.",
    ],
    guides: [
      { titre: "Rénover une maison amiénoise : préserver le cachet, améliorer le confort", href: "/blog/renovation-maison-amienoise-somme/" },
      { titre: "MaPrimeRénov' rénovation d'ampleur : conditions et démarches", href: "/blog/maprimerenov-renovation-ampleur-oise-somme/" },
      ...guidesCommuns,
    ],
    faq: [
      { q: "Le nouveau PLU d'Amiens change-t-il mon projet ?", r: "Peut-être. Il a été adopté le 11 décembre 2025 : relisez le règlement de votre zone avant de déposer une déclaration préalable ou un permis, surtout si le projet a été préparé avec l'ancien PLU." },
      { q: "Intervenez-vous à Amiens alors que vous êtes basé dans l'Oise ?", r: "Oui. J'accompagne les projets dans l'Oise et dans la Somme, Amiens comprise." },
      { q: "Où obtenir un conseil gratuit sur les aides à Amiens ?", r: "Auprès de l'espace conseil France Rénov' d'Amiens, 93 rue du Hocquet, ou au 0 808 800 700." },
    ],
    sources: [
      { titre: "La Gazette France : Amiens adopte un nouveau PLU (11 décembre 2025)", url: "https://www.lagazettefrance.fr/article/amiens-urbanisme-et-environnement-au-c-ur-du-nouveau-plu" },
      { titre: "Ville d'Amiens : délibération de révision générale du PLU (PLU approuvé en 2006)", url: "https://amiens.fr/Media/services/PLU/Maj-revision-22/Deliberation-280121" },
      { titre: "Annuaire de l'administration : espaces conseil France Rénov' de la Somme", url: "https://www.pour-les-personnes-agees.gouv.fr/annuaire-france-renov/somme-80" },
      { titre: "DREAL Hauts-de-France : sites inscrits de Picardie (dont Amiens)", url: "https://www.hauts-de-france.developpement-durable.gouv.fr/IMG/pdf/picardie_doctrine_site_inscrit_cle6bf56a.pdf" },
      ABF, ATLAS, FRANCE_RENOV,
    ],
    majLe: "2026-12-05",
  },
  {
    slug: "clermont",
    nom: "Clermont",
    departement: "Oise (60)",
    interco: "Pays du Clermontois",
    titre: "Rénovation à Clermont (Oise) : vos travaux",
    description: "Rénover à Clermont (Oise) : PLU, monuments historiques du centre, mouvements de terrain. Cadrage, budget indicatif et entreprises hemea.",
    h1: "Préparer une rénovation à Clermont, dans l'Oise.",
    chapo: "Clermont est une ville en pente, avec un centre ancien riche en monuments. Avant de chiffrer une extension, une façade ou une toiture, deux vérifications comptent : ce que dit le sous-sol et ce que protège le patrimoine.",
    urbanisme: {
      titre: "Un PLU communal et un guichet en ligne partagé",
      paragraphes: [
        "Le plan local d'urbanisme de Clermont a été approuvé le 12 mars 2019. Il se télécharge sur le site de la ville, dont le service urbanisme reçoit sur rendez-vous. Vérifiez avec lui la version du règlement en vigueur à la date de votre dépôt.",
        "Les déclarations préalables et les permis peuvent être déposés en ligne sur Urba+, le guichet commun aux 18 communes du Pays du Clermontois. L'intercommunalité a aussi travaillé à un plan local d'urbanisme intercommunal (PLUi-HM), dont le projet d'aménagement a été rédigé en janvier 2025 : demandez où il en est si votre projet est prévu à moyen terme.",
      ],
    },
    patrimoine: {
      titre: "Mouvements de terrain et monuments : deux points à vérifier",
      paragraphes: [
        "Depuis le 20 février 1989, la commune est couverte par un plan de prévention des risques liés aux mouvements de terrain, de type glissement. Son règlement distingue des zones rouge, bleue et blanche. En zone rouge, les travaux sont très encadrés et modifier un bâtiment existant suppose une étude préalable de l'impact sur la stabilité.",
        "Le rapport de présentation du PLU signale aussi des secteurs sensibles à l'effondrement de cavités, et un aléa fort ou moyen de retrait-gonflement des argiles sur environ 15 % de la commune, surtout dans la vallée de la Brêche. Pour une extension ou un terrassement, ces points se regardent avant tout budget.",
        "Dans le centre, l'ancien donjon est inscrit aux monuments historiques depuis 1950, comme les façades avec tourelle de l'ancienne sous-préfecture (1927) et la façade du 4 place de l'Hôtel-de-Ville (1998). Le PLU recense également l'hôtel de ville, l'église Saint-Samson et la porte Nointel. Aux abords de ces monuments, des travaux de façade, de toiture ou de menuiseries peuvent demander l'accord de l'architecte des Bâtiments de France : vérifiez votre adresse sur l'Atlas des patrimoines.",
      ],
    },
    franceRenov: [
      "L'ADIL de l'Oise tient une permanence France Rénov' à Clermont, 9 rue Henri Breuil, le premier jeudi du mois de 14 h à 17 h, uniquement sur rendez-vous (03 44 48 61 30 ou en ligne).",
      "Ce conseil public et gratuit vous aide à repérer les aides mobilisables. Mon rôle est complémentaire : cadrer le projet, estimer une enveloppe et consulter des entreprises labellisées hemea.",
    ],
    guides: [
      { titre: "Aménager ses combles : quelles autorisations et quel budget ?", href: "/blog/amenager-combles-maison-oise-somme/" },
      { titre: "Visiter une maison ancienne : ce qu'il faut vérifier", href: "/blog/premiere-visite-maison-ancienne-oise-somme/" },
      ...guidesCommuns,
    ],
    faq: [
      { q: "Mon terrain à Clermont est-il concerné par les mouvements de terrain ?", r: "Cela dépend de sa zone. Le plan de prévention des risques distingue des zones rouge, bleue et blanche : le service urbanisme de la ville peut vous indiquer celle de votre parcelle. À faire avant de chiffrer une extension, un terrassement ou une reprise de structure." },
      { q: "Faut-il l'accord de l'architecte des Bâtiments de France dans le centre de Clermont ?", r: "C'est possible : plusieurs monuments historiques se trouvent dans le centre. Si votre adresse est dans leurs abords, les travaux qui modifient l'aspect extérieur demandent son accord. L'Atlas des patrimoines permet de le vérifier." },
      { q: "Où déposer une déclaration préalable à Clermont ?", r: "En ligne, sur le guichet Urba+ partagé par les 18 communes du Pays du Clermontois, ou auprès du service urbanisme de la ville, qui reçoit sur rendez-vous." },
    ],
    sources: [
      { titre: "Ville de Clermont : urbanisme, PLU approuvé le 12 mars 2019 et guichet Urba+ (consulté le 16 décembre 2026)", url: "https://www.clermont-oise.fr/mairie/urbanisme/" },
      { titre: "Ville de Clermont : rapport de présentation du PLU (risques, cavités, argiles, monuments)", url: "https://www.clermont-oise.fr/wp-content/uploads/PLU-2016/(1)2_1a_Clermont_Diag_EIE_modif%20simpl.pdf" },
      { titre: "Préfecture de l'Oise : règlement du plan d'exposition aux risques de mouvements de terrain de Clermont", url: "https://www.oise.gouv.fr/contenu/telechargement/9839/66673/file/R%C3%A8glement%20Clermont%20.pdf" },
      { titre: "Pays du Clermontois : projet d'aménagement du PLUi-HM (version du 23 janvier 2025)", url: "https://www.breuillesec.fr/wp-content/uploads/2025/02/PADD-CLERMONTOIS-VF-23.01.25.pdf" },
      { titre: "Ministère de la Culture, base Mérimée : ancien donjon de Clermont", url: "https://pop.culture.gouv.fr/notice/merimee/PA00114598" },
      { titre: "Ministère de la Culture, base Mérimée : ancienne sous-préfecture de Clermont", url: "https://pop.culture.gouv.fr/notice/merimee/PA00114603" },
      { titre: "Ministère de la Culture, base Mérimée : hôtel particulier, 4 place de l'Hôtel-de-Ville", url: "https://pop.culture.gouv.fr/notice/merimee/PA60000015" },
      { titre: "ADIL de l'Oise : horaires et permanences (consulté le 16 décembre 2026)", url: "https://www.anil.org/adil-60/horaires-et-permanences/" },
      ABF, ATLAS,
    ],
    majLe: "2026-12-16",
  },
];
