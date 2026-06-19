// ─────────────────────────────────────────────────────────────────────────
// GloriaFab — Realisations data
//
// This file is the single source of truth for the "Réalisations" page.
// Each entry represents one item in the showcase (NOT a product for sale).
//
// This list reflects the validated GloriaFab V1 article list — exactly
// 33 articles (12 Homme, 14 Femme, 3 Enfant, 4 Travail & Linge).
// Do not add or remove articles without updating the validated list first.
//
// To edit a realisation:
//   1. Find it below by its `code`.
//   2. Edit the text fields directly.
//   3. Images live in /public/assets/realisations/<id>/ as
//      01.webp, 02.webp, 03.webp, 04.webp — replace those files directly,
//      no code change needed if you keep the same file names.
//   4. Optional fields (material, usage) are hidden automatically in the
//      modal if left empty — no need to delete the field, just omit it.
//
// See README.md → "Comment remplacer les photos" for non-developer instructions.
// ─────────────────────────────────────────────────────────────────────────

export type RealisationCategory =
  | "vetements"
  | "lingerie"
  | "travail"
  | "sport"
  | "uniformes"
  | "maison";

export type RealisationAudience =
  | "homme"
  | "femme"
  | "enfant"
  | "unisexe"
  | "b2b"
  | "maison";

export interface Realisation {
  id: string;
  code: string;
  name: string;
  category: RealisationCategory;
  audience: RealisationAudience;
  description: string;
  material?: string;
  usage?: string;
  /**
   * Kept in the data model for potential future use (e.g. a "customizable"
   * filter or icon in V2). Intentionally NOT rendered in the modal in V1.
   */
  customizable?: boolean;
  images: string[]; // 1 to 4 images, local paths under /assets/realisations/<id>/
  featured?: boolean;
}

export const realisations: Realisation[] = [
  // ── HOMME — 12 articles ──────────────────────────────────────────────
  {
    id: "h001-tshirt-homme-col-rond-manches-courtes",
    code: "H001",
    name: "T-shirt homme col rond manches courtes",
    category: "vetements",
    audience: "homme",
    description:
      "T-shirt essentiel à col rond, coupe confortable et finitions soignées. Une base intemporelle pensée pour les collections casual.",
    material: "Jersey coton",
    usage: "Casual / quotidien",
    customizable: true,
    images: [
      "/assets/realisations/h001-tshirt-homme-col-rond-manches-courtes/01.webp",
      "/assets/realisations/h001-tshirt-homme-col-rond-manches-courtes/02.webp",
      "/assets/realisations/h001-tshirt-homme-col-rond-manches-courtes/03.webp",
      "/assets/realisations/h001-tshirt-homme-col-rond-manches-courtes/04.webp",
    ],
    featured: false,
  },
  {
    id: "h002-polo-homme-manches-courtes",
    code: "H002",
    name: "Polo homme manches courtes",
    category: "vetements",
    audience: "homme",
    description:
      "Polo à col structuré et finitions précises, pensé pour un rendu élégant et confortable. Adapté aux collections casual ou semi-formelles.",
    material: "Piqué coton",
    usage: "Casual chic / uniforme léger",
    customizable: true,
    images: [
      "/assets/realisations/h002-polo-homme-manches-courtes/01.webp",
      "/assets/realisations/h002-polo-homme-manches-courtes/02.webp",
    ],
    featured: false,
  },
  {
    id: "h003-tshirt-homme-manches-longues-leger",
    code: "H003",
    name: "T-shirt homme manches longues léger",
    category: "vetements",
    audience: "homme",
    description:
      "T-shirt manches longues en matière légère, pensé pour les demi-saisons. Coupe simple et confection propre pour une pièce facile à décliner.",
    material: "Jersey léger",
    usage: "Demi-saison / casual",
    customizable: true,
    images: [
      "/assets/realisations/h003-tshirt-homme-manches-longues-leger/01.webp",
      "/assets/realisations/h003-tshirt-homme-manches-longues-leger/02.webp",
    ],
    featured: false,
  },
  {
    id: "h004-sweatshirt-homme-col-rond-premium",
    code: "H004",
    name: "Sweatshirt homme col rond premium",
    category: "vetements",
    audience: "homme",
    description:
      "Sweatshirt col rond en molleton premium, confection soignée et tombé confortable. Une pièce polyvalente pour les collections automne-hiver.",
    material: "Molleton premium",
    usage: "Casual / mi-saison",
    customizable: true,
    images: [
      "/assets/realisations/h004-sweatshirt-homme-col-rond-premium/01.webp",
      "/assets/realisations/h004-sweatshirt-homme-col-rond-premium/02.webp",
      "/assets/realisations/h004-sweatshirt-homme-col-rond-premium/03.webp",
    ],
    featured: false,
  },
  {
    id: "h005-hoodie-homme-classique",
    code: "H005",
    name: "Hoodie homme classique",
    category: "vetements",
    audience: "homme",
    description:
      "Hoodie classique à capuche, conçu pour le confort et la simplicité. Confection résistante et finitions nettes pour un usage quotidien.",
    material: "Molleton",
    usage: "Casual / streetwear",
    customizable: true,
    images: [
      "/assets/realisations/h005-hoodie-homme-classique/01.webp",
      "/assets/realisations/h005-hoodie-homme-classique/02.webp",
      "/assets/realisations/h005-hoodie-homme-classique/03.webp",
    ],
    featured: true,
  },
  {
    id: "h006-bermuda-homme-molletonne",
    code: "H006",
    name: "Bermuda homme molletonné",
    category: "vetements",
    audience: "homme",
    description:
      "Bermuda en molleton doux, pensé pour le confort et la détente. Coupe simple et taille élastiquée pour une pièce facile à porter.",
    material: "Molleton léger",
    usage: "Détente / casual",
    customizable: true,
    images: [
      "/assets/realisations/h006-bermuda-homme-molletonne/01.webp",
      "/assets/realisations/h006-bermuda-homme-molletonne/02.webp",
    ],
    featured: false,
  },
  {
    id: "h007-jogging-homme-zippe-capuche-pantalon",
    code: "H007",
    name: "Jogging homme zippé à capuche + pantalon",
    category: "sport",
    audience: "homme",
    description:
      "Ensemble jogging zippé avec capuche, associé à un pantalon assorti. Confection pensée pour le mouvement et le confort quotidien.",
    material: "Molleton ou interlock",
    usage: "Sport / casual",
    customizable: true,
    images: [
      "/assets/realisations/h007-jogging-homme-zippe-capuche-pantalon/01.webp",
      "/assets/realisations/h007-jogging-homme-zippe-capuche-pantalon/02.webp",
      "/assets/realisations/h007-jogging-homme-zippe-capuche-pantalon/03.webp",
    ],
    featured: false,
  },
  {
    id: "h008-ensemble-sport-homme-zippe-col-montant-pantalon",
    code: "H008",
    name: "Ensemble sport homme zippé col montant + pantalon",
    category: "sport",
    audience: "homme",
    description:
      "Ensemble sport avec veste zippée à col montant et pantalon coordonné. Une silhouette structurée pensée pour les lignes sport modernes.",
    material: "Interlock technique",
    usage: "Sport / training",
    customizable: true,
    images: [
      "/assets/realisations/h008-ensemble-sport-homme-zippe-col-montant-pantalon/01.webp",
      "/assets/realisations/h008-ensemble-sport-homme-zippe-col-montant-pantalon/02.webp",
    ],
    featured: false,
  },
  {
    id: "h009-ensemble-kamraya-homme-chemise-pantalon",
    code: "H009",
    name: "Ensemble Kamraya homme chemise + pantalon",
    category: "vetements",
    audience: "homme",
    description:
      "Ensemble léger composé d'une chemise et d'un pantalon assorti, inspiré des tenues estivales. Confection fluide adaptée aux climats chauds.",
    material: "Tissu léger",
    usage: "Été / casual",
    customizable: true,
    images: [
      "/assets/realisations/h009-ensemble-kamraya-homme-chemise-pantalon/01.webp",
      "/assets/realisations/h009-ensemble-kamraya-homme-chemise-pantalon/02.webp",
      "/assets/realisations/h009-ensemble-kamraya-homme-chemise-pantalon/03.webp",
    ],
    featured: true,
  },
  {
    id: "h010-ensemble-detente-homme-tshirt-col-fendu-short",
    code: "H010",
    name: "Ensemble détente homme T-shirt col fendu + short",
    category: "vetements",
    audience: "homme",
    description:
      "Ensemble détente composé d'un T-shirt col fendu et d'un short assorti. Une pièce confortable pensée pour les collections homewear et casual.",
    material: "Jersey coton",
    usage: "Détente / homewear",
    customizable: true,
    images: [
      "/assets/realisations/h010-ensemble-detente-homme-tshirt-col-fendu-short/01.webp",
      "/assets/realisations/h010-ensemble-detente-homme-tshirt-col-fendu-short/02.webp",
    ],
    featured: false,
  },
  {
    id: "h011-camisole-homme",
    code: "H011",
    name: "Camisole homme",
    category: "lingerie",
    audience: "homme",
    description:
      "Camisole légère et confortable, adaptée aux lignes de sous-vêtements essentiels. Confection simple avec finitions propres.",
    material: "Coton léger",
    usage: "Sous-vêtement / basique",
    customizable: true,
    images: [
      "/assets/realisations/h011-camisole-homme/01.webp",
    ],
    featured: false,
  },
  {
    id: "h012-boxer-homme",
    code: "H012",
    name: "Boxer homme",
    category: "lingerie",
    audience: "homme",
    description:
      "Boxer en coton stretch, pensé pour le confort quotidien. Finitions souples, maintien agréable et coupe simple.",
    material: "Coton stretch",
    usage: "Sous-vêtement",
    customizable: true,
    images: [
      "/assets/realisations/h012-boxer-homme/01.webp",
    ],
    featured: false,
  },

  // ── FEMME — 14 articles ──────────────────────────────────────────────
  {
    id: "f001-tshirt-femme-ete-coupe-ajustee",
    code: "F001",
    name: "T-shirt femme été coupe ajustée",
    category: "vetements",
    audience: "femme",
    description:
      "T-shirt à coupe ajustée et toucher doux, conçu pour les collections estivales. Une pièce simple, féminine et facile à décliner.",
    material: "Jersey léger",
    usage: "Casual / été",
    customizable: true,
    images: [
      "/assets/realisations/f001-tshirt-femme-ete-coupe-ajustee/01.webp",
      "/assets/realisations/f001-tshirt-femme-ete-coupe-ajustee/02.webp",
    ],
    featured: false,
  },
  {
    id: "f002-polo-femme-coupe-ajustee",
    code: "F002",
    name: "Polo femme coupe ajustée",
    category: "vetements",
    audience: "femme",
    description:
      "Polo à coupe ajustée et col structuré, adapté aux collections casual ou uniformes élégants. Rendu soigné et confortable.",
    material: "Piqué coton",
    usage: "Casual / uniforme premium",
    customizable: true,
    images: [
      "/assets/realisations/f002-polo-femme-coupe-ajustee/01.webp",
      "/assets/realisations/f002-polo-femme-coupe-ajustee/02.webp",
    ],
    featured: false,
  },
  {
    id: "f003-pull-femme-raye-manches-longues",
    code: "F003",
    name: "Pull femme rayé manches longues",
    category: "vetements",
    audience: "femme",
    description:
      "Pull rayé à manches longues, pensé pour les collections automne-hiver. Maille douce et silhouette féminine au tombé confortable.",
    material: "Maille tricotée",
    usage: "Automne / hiver",
    customizable: true,
    images: [
      "/assets/realisations/f003-pull-femme-raye-manches-longues/01.webp",
      "/assets/realisations/f003-pull-femme-raye-manches-longues/02.webp",
    ],
    featured: false,
  },
  {
    id: "f004-pull-femme-cashmere-touch",
    code: "F004",
    name: "Pull femme Cashmere Touch",
    category: "vetements",
    audience: "femme",
    description:
      "Pull au toucher cashmere, conçu pour une silhouette élégante et confortable. Une pièce premium adaptée aux collections féminines raffinées.",
    material: "Maille douce effet cashmere",
    usage: "Premium / casual chic",
    customizable: true,
    images: [
      "/assets/realisations/f004-pull-femme-cashmere-touch/01.webp",
    ],
    featured: false,
  },
  {
    id: "f005a-robe-femme-ete-imprimee-florale",
    code: "F005-A",
    name: "Robe femme été imprimée florale",
    category: "vetements",
    audience: "femme",
    description:
      "Robe d'été à imprimé floral, silhouette fluide et féminine. Confection légère avec finitions propres et tombé naturel.",
    material: "Tissu léger fluide",
    usage: "Été / fashion",
    customizable: true,
    images: [
      "/assets/realisations/f005a-robe-femme-ete-imprimee-florale/01.webp",
      "/assets/realisations/f005a-robe-femme-ete-imprimee-florale/02.webp",
      "/assets/realisations/f005a-robe-femme-ete-imprimee-florale/03.webp",
    ],
    featured: true,
  },
  {
    id: "f005b-robe-femme-ete-rayee",
    code: "F005-B",
    name: "Robe femme été rayée",
    category: "vetements",
    audience: "femme",
    description:
      "Robe d'été rayée, pensée pour une silhouette légère et estivale. Une déclinaison graphique de la robe été, confortable et élégante.",
    material: "Tissu léger fluide",
    usage: "Été / fashion",
    customizable: true,
    images: [
      "/assets/realisations/f005b-robe-femme-ete-rayee/01.webp",
      "/assets/realisations/f005b-robe-femme-ete-rayee/02.webp",
    ],
    featured: false,
  },
  {
    id: "f006-ensemble-kamraya-femme-chemise-pantalon",
    code: "F006",
    name: "Ensemble Kamraya femme chemise + pantalon",
    category: "vetements",
    audience: "femme",
    description:
      "Ensemble composé d'une chemise légère et d'un pantalon assorti. Une pièce fluide et élégante, adaptée aux collections estivales.",
    material: "Tissu léger",
    usage: "Été / casual chic",
    customizable: true,
    images: [
      "/assets/realisations/f006-ensemble-kamraya-femme-chemise-pantalon/01.webp",
      "/assets/realisations/f006-ensemble-kamraya-femme-chemise-pantalon/02.webp",
      "/assets/realisations/f006-ensemble-kamraya-femme-chemise-pantalon/03.webp",
    ],
    featured: true,
  },
  {
    id: "f007-legging-femme-taille-haute",
    code: "F007",
    name: "Legging femme taille haute",
    category: "sport",
    audience: "femme",
    description:
      "Legging taille haute en matière extensible, pensé pour le confort et le maintien. Une base essentielle pour lignes sport ou casual.",
    material: "Jersey stretch",
    usage: "Sport / casual",
    customizable: true,
    images: [
      "/assets/realisations/f007-legging-femme-taille-haute/01.webp",
    ],
    featured: false,
  },
  {
    id: "f008-pyjama-femme-ete-debardeur-short",
    code: "F008",
    name: "Pyjama femme été débardeur + short",
    category: "lingerie",
    audience: "femme",
    description:
      "Pyjama d'été composé d'un débardeur et d'un short léger, conçu pour les lignes homewear. Toucher doux et finitions agréables.",
    material: "Coton léger ou jersey",
    usage: "Homewear / nuit",
    customizable: true,
    images: [
      "/assets/realisations/f008-pyjama-femme-ete-debardeur-short/01.webp",
      "/assets/realisations/f008-pyjama-femme-ete-debardeur-short/02.webp",
    ],
    featured: false,
  },
  {
    id: "f009-pyjama-femme-satin-manches-longues",
    code: "F009",
    name: "Pyjama femme satin manches longues",
    category: "lingerie",
    audience: "femme",
    description:
      "Pyjama satiné à manches longues, pensé pour une touche élégante en homewear. Confection soignée et tombé soyeux.",
    material: "Satin",
    usage: "Homewear / nuit",
    customizable: true,
    images: [
      "/assets/realisations/f009-pyjama-femme-satin-manches-longues/01.webp",
    ],
    featured: false,
  },
  {
    id: "f010a-jebba-traditionnelle-femme-turquoise",
    code: "F010-A",
    name: "Jebba traditionnelle femme turquoise",
    category: "vetements",
    audience: "femme",
    description:
      "Jebba traditionnelle revisitée en turquoise, confection soignée. Une pièce qui valorise l'élégance et le savoir-faire textile.",
    material: "Tissu fluide ou structuré selon modèle",
    usage: "Traditionnel / occasion",
    customizable: true,
    images: [
      "/assets/realisations/f010a-jebba-traditionnelle-femme-turquoise/01.webp",
      "/assets/realisations/f010a-jebba-traditionnelle-femme-turquoise/02.webp",
    ],
    featured: false,
  },
  {
    id: "f010b-jebba-traditionnelle-femme-noire",
    code: "F010-B",
    name: "Jebba traditionnelle femme noire",
    category: "vetements",
    audience: "femme",
    description:
      "Jebba traditionnelle en noir, silhouette sobre et élégante. Confection soignée qui valorise la simplicité et le détail textile.",
    material: "Tissu fluide ou structuré selon modèle",
    usage: "Traditionnel / occasion",
    customizable: true,
    images: [
      "/assets/realisations/f010b-jebba-traditionnelle-femme-noire/01.webp",
      "/assets/realisations/f010b-jebba-traditionnelle-femme-noire/02.webp",
    ],
    featured: false,
  },
  {
    id: "f010c-jebba-traditionnelle-femme-corail",
    code: "F010-C",
    name: "Jebba traditionnelle femme corail",
    category: "vetements",
    audience: "femme",
    description:
      "Jebba traditionnelle en corail, une déclinaison colorée et chaleureuse. Confection soignée et finitions élégantes.",
    material: "Tissu fluide ou structuré selon modèle",
    usage: "Traditionnel / occasion",
    customizable: true,
    images: [
      "/assets/realisations/f010c-jebba-traditionnelle-femme-corail/01.webp",
      "/assets/realisations/f010c-jebba-traditionnelle-femme-corail/02.webp",
    ],
    featured: false,
  },
  {
    id: "f010d-robe-jebba-traditionnelle-femme-unie",
    code: "F010-D",
    name: "Robe/Jebba traditionnelle femme unie",
    category: "vetements",
    audience: "femme",
    description:
      "Robe-Jebba traditionnelle en coloris uni, pensée pour une élégance sobre. Une pièce intemporelle qui prolonge le savoir-faire local.",
    material: "Tissu fluide ou structuré selon modèle",
    usage: "Traditionnel / occasion",
    customizable: true,
    images: [
      "/assets/realisations/f010d-robe-jebba-traditionnelle-femme-unie/01.webp",
      "/assets/realisations/f010d-robe-jebba-traditionnelle-femme-unie/02.webp",
    ],
    featured: false,
  },

  // ── ENFANT — 3 articles ──────────────────────────────────────────────
  {
    id: "e001-ensemble-garcon-ete-tshirt-bermuda",
    code: "E001",
    name: "Ensemble garçon été T-shirt + bermuda",
    category: "vetements",
    audience: "enfant",
    description:
      "Ensemble garçon composé d'un T-shirt et d'un bermuda léger. Confection confortable, adaptée au mouvement et aux collections enfant.",
    material: "Jersey coton + tissu léger",
    usage: "Enfant / été",
    customizable: true,
    images: [
      "/assets/realisations/e001-ensemble-garcon-ete-tshirt-bermuda/01.webp",
      "/assets/realisations/e001-ensemble-garcon-ete-tshirt-bermuda/02.webp",
    ],
    featured: true,
  },
  {
    id: "e002-ensemble-fille-ete-tshirt-jupe",
    code: "E002",
    name: "Ensemble fille été T-shirt + jupe",
    category: "vetements",
    audience: "enfant",
    description:
      "Ensemble fille composé d'un T-shirt et d'une jupe assortie. Une pièce légère, joyeuse et confortable pour collections enfant.",
    material: "Jersey coton + tissu léger",
    usage: "Enfant / été",
    customizable: true,
    images: [
      "/assets/realisations/e002-ensemble-fille-ete-tshirt-jupe/01.webp",
      "/assets/realisations/e002-ensemble-fille-ete-tshirt-jupe/02.webp",
    ],
    featured: false,
  },
  {
    id: "e003-robe-fille-ete-imprimee-florale",
    code: "E003",
    name: "Robe fille été imprimée florale",
    category: "vetements",
    audience: "enfant",
    description:
      "Robe fille à imprimé floral, légère et confortable pour l'été. Confection soignée pensée pour le mouvement et la douceur au porté.",
    material: "Tissu léger",
    usage: "Enfant / été",
    customizable: true,
    images: [
      "/assets/realisations/e003-robe-fille-ete-imprimee-florale/01.webp",
      "/assets/realisations/e003-robe-fille-ete-imprimee-florale/02.webp",
    ],
    featured: false,
  },

  // ── TRAVAIL & LINGE — 4 articles ─────────────────────────────────────
  {
    id: "p001a-blouse-travail-femme-rayee",
    code: "P001-A",
    name: "Blouse de travail femme rayée",
    category: "travail",
    audience: "b2b",
    description:
      "Blouse de travail rayée, fonctionnelle et adaptée aux environnements professionnels. Coupe pratique et finitions résistantes.",
    material: "Coton ou polycoton",
    usage: "Industrie / atelier / multi-secteurs",
    customizable: true,
    images: [
      "/assets/realisations/p001a-blouse-travail-femme-rayee/01.webp",
      "/assets/realisations/p001a-blouse-travail-femme-rayee/02.webp",
    ],
    featured: false,
  },
  {
    id: "p001b-blouse-travail-homme",
    code: "P001-B",
    name: "Blouse de travail homme",
    category: "travail",
    audience: "b2b",
    description:
      "Blouse de travail simple et fonctionnelle, adaptée aux environnements professionnels. Confection résistante et coupe pratique.",
    material: "Coton ou polycoton",
    usage: "Industrie / atelier / multi-secteurs",
    customizable: true,
    images: [
      "/assets/realisations/p001b-blouse-travail-homme/01.webp",
      "/assets/realisations/p001b-blouse-travail-homme/02.webp",
    ],
    featured: false,
  },
  {
    id: "p002-tablier-demi-long-serveur",
    code: "P002",
    name: "Tablier demi-long serveur",
    category: "travail",
    audience: "b2b",
    description:
      "Tablier demi-long pour service et restauration, pensé pour une utilisation professionnelle. Design sobre, pratique et facile à personnaliser.",
    material: "Coton ou polycoton",
    usage: "Hôtellerie / restauration",
    customizable: true,
    images: [
      "/assets/realisations/p002-tablier-demi-long-serveur/01.webp",
    ],
    featured: false,
  },
  {
    id: "p003-parure-lit-coussins",
    code: "P003",
    name: "Parure de lit et coussins",
    category: "maison",
    audience: "maison",
    description:
      "Parure de lit et coussins assortis, conçue pour offrir confort, simplicité et finition propre. Une réalisation qui illustre notre savoir-faire en linge de maison.",
    material: "Coton ou polycoton",
    usage: "Linge de maison / literie",
    customizable: true,
    images: [
      "/assets/realisations/p003-parure-lit-coussins/01.webp",
      "/assets/realisations/p003-parure-lit-coussins/02.webp",
    ],
    featured: true,
  },
];
