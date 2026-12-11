export const site = {
  name: "Yehiel YANOU",
  brand: "yepy.soft",
  title: "Ingénieur Logiciel Full-Stack, Consultant IT & Formateur",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yepy-soft.tech",
  location: "Cameroun",
  email: "yanou.yehiel@yahoo.com",
  phone: "+237 695 707 732",
  linkedin: "https://linkedin.com/in/yehiel-yanou-150444221",
  roles: [
    "Développeur Full-Stack & IA",
    "Consultant IT",
    "Architecte d'API & SaaS",
    "Développeur Mobile",
    "Formateur & Mentor",
  ],
  intro:
    "Je conçois, développe et déploie avec mon équipe des plateformes web et mobiles robustes, du backend Spring Boot / Node.js jusqu'à l'interface Next.js et React Native, avec le DevOps pour les mettre en production.",
  stats: [
    { value: "3–6", label: "Personnes encadrées par projet" },
    { value: "Web + Mobile", label: "Du backend à la production" },
    { value: "CM · FR · CA", label: "Marchés de mes produits" },
  ],
};

export const stack = [
  "Spring Boot",
  "Java",
  "TypeScript",
  "Node.js",
  "Next.js",
  "React Native",
  "Expo",
  "MySQL",
  "Redis",
  "Nginx",
  "Apache",
  "Linux VPS",
  "CI/CD",
  "Tailwind CSS",
  "GSAP",
];

export const services = [
  {
    n: "01",
    title: "Plateformes web & SaaS",
    text: "Applications Next.js et APIs Spring Boot / Node.js, back-offices et dashboards pensés pour des équipes non techniques.",
  },
  {
    n: "02",
    title: "Applications mobiles",
    text: "Apps React Native / Expo performantes, connectées à des backends sécurisés, prêtes pour les stores.",
  },
  {
    n: "03",
    title: "Fintech & paiements",
    text: "Portefeuilles, transferts, paiements de frais : des flux fiables pour le Cameroun et le Canada.",
  },
  {
    n: "04",
    title: "DevOps & mise en production",
    text: "Déploiement sur VPS Linux, Nginx/Apache, cache Redis, pipelines CI/CD et supervision.",
  },
  {
    n: "05",
    title: "Conseil & encadrement",
    text: "Cadrage, architecture, feuille de route et pilotage d'équipes de 3 à 6 développeurs.",
  },
  {
    n: "06",
    title: "Formation & mentorat",
    text: "Montée en compétences d'équipes et de développeurs juniors : bonnes pratiques, architecture, revues de code.",
  },
];

export type Project = {
  slug: string;
  title: string;
  tag: string;
  tagline: string;
  summary: string;
  description: string[];
  features: string[];
  role: string;
  stack: string[];
  href?: string;
  logos: { src: string; alt: string }[];
  cover?: string;
  /** Couleur d'ambiance du projet (halos, accents). */
  color: string;
};

export const projects: Project[] = [
  {
    slug: "gesco",
    title: "GESCo School App",
    tag: "Éducation · SaaS · IA",
    tagline: "La gestion scolaire augmentée par l'IA.",
    summary:
      "SaaS de gestion scolaire pour les établissements camerounais : notes, bulletins, présences, paiements Mobile Money et une IA qui détecte tôt les élèves en difficulté.",
    description: [
      "GESCo est une plateforme SaaS de gestion scolaire pensée pour les établissements camerounais. Elle réunit la vie de l'école dans un seul outil : saisie des notes et génération des bulletins, suivi des présences, emplois du temps et paiement des frais par Mobile Money (MTN MoMo, Orange Money).",
      "Une application mobile accompagne les enseignants au quotidien (sessions de saisie de notes, appel en classe, emploi du temps) et tient les parents informés de la scolarité de leurs enfants.",
      "Une couche d'IA analyse l'évolution des notes pour détecter tôt les élèves en difficulté, prédire les résultats aux examens par élève, classe et matière, et recommander des actions pédagogiques ciblées comme des sessions de rattrapage. Elle compare aussi les promotions pour repérer les blocages communs à plusieurs classes.",
    ],
    features: [
      "Notes, bulletins et statistiques par classe",
      "Présences et emplois du temps",
      "Paiement des frais via MTN MoMo et Orange Money",
      "Application mobile enseignants & parents",
      "Détection précoce des élèves en difficulté",
      "Prédiction des résultats aux examens",
    ],
    role: "Conception, architecture et pilotage de l'équipe de développement",
    stack: ["Next.js", "Node.js", "React Native", "IA prédictive", "Mobile Money"],
    href: "https://gesco-app.com",
    logos: [{ src: "/images/projects/gesco/Logo_IconeApp_Color_v2_512x512.png", alt: "Logo GESCo" }],
    cover: "/images/projects/gesco/cover.png",
    color: "#22c08a",
  },
  {
    slug: "sendo",
    title: "Sendo",
    tag: "Fintech · Mobile",
    tagline: "Gérer, payer et envoyer de l'argent, du Canada au Cameroun.",
    summary:
      "Écosystème fintech : portefeuille multi-devises, transferts Canada–Cameroun, Mobile Money et cartes virtuelles prépayées VISA pour payer en ligne.",
    description: [
      "Sendo est une plateforme fintech sécurisée qui simplifie la gestion financière au quotidien, avec un focus sur les transferts d'argent entre le Canada et le Cameroun.",
      "L'application mobile réunit un portefeuille électronique multi-devises, l'envoi et le retrait via Mobile Money (MTN, Orange) et le paiement de factures.",
      "Chaque utilisateur peut créer en quelques secondes sa propre carte virtuelle prépayée VISA, directement depuis l'application. Il la recharge depuis son portefeuille ou par Mobile Money, puis l'utilise pour payer en ligne : abonnements, achats sur les sites internationaux, services numériques. Il suit ses dépenses en temps réel et peut geler la carte à tout moment.",
      "Côté backend, l'accent a été mis sur la fiabilité des flux financiers : système de commissions et de taux de change, vérification d'identité (KYC) et sécurité renforcée, de la conception jusqu'à la mise en production.",
    ],
    features: [
      "Carte virtuelle prépayée VISA en quelques secondes",
      "Recharge de la carte et paiements en ligne",
      "Portefeuille électronique multi-devises",
      "Intégration Mobile Money (MTN, Orange)",
      "Gestion des dépenses et des dettes",
      "Commissions & taux de change",
      "KYC et sécurité renforcée",
    ],
    role: "Team Lead & Backend Developer",
    stack: ["Node.js", "Express.js", "MySQL", "Sequelize", "Redis", "React Native (Expo)", "Next.js"],
    logos: [{ src: "/images/projects/sendo/icon-sendo.png", alt: "Logo Sendo" }],
    cover: "/images/projects/sendo/cover.png",
    color: "#16a34a",
  },
  {
    slug: "luvnote",
    title: "LuvNote",
    tag: "Social · Matching · Rencontre",
    tagline: "L'application qui connecte les cœurs.",
    summary:
      "Plateforme sociale et de rencontres : profils, stories, messagerie privée, matching intelligent et dashboard d'administration.",
    description: [
      "LuvNote est une plateforme sociale moderne et sécurisée pour partager, discuter et créer de véritables connexions.",
      "Les utilisateurs créent des profils personnalisés, publient des stories et des posts, échangent via une messagerie privée et découvrent des profils grâce à un algorithme de matching. Les notifications en temps réel gardent la conversation vivante.",
      "J'ai conçu et développé le backend complet : API, base de données, authentification JWT et mise en cache Redis, avec un dashboard d'administration pour la modération.",
    ],
    features: [
      "Profils personnalisés et authentiques",
      "Stories, publications et réactions",
      "Messagerie privée sécurisée",
      "Matching intelligent",
      "Notifications en temps réel",
      "Dashboard d'administration",
    ],
    role: "Conception & développement complet (backend, API & base de données)",
    stack: ["Java", "Spring Boot", "MySQL", "Redis", "JWT", "Next.js", "Expo"],
    href: "https://luvnote.io",
    logos: [{ src: "/images/projects/luvnote/logofullDark.png", alt: "Logo LuvNote" }],
    cover: "/images/projects/luvnote/cover.png",
    color: "#ef4444",
  },
  {
    slug: "payschool-sfe-connect",
    title: "PaySchool / SFE Connect",
    tag: "Fintech · Éducation",
    tagline: "Payer la scolarité, simplement.",
    summary: "Plateformes de paiement des frais de scolarité au Cameroun et au Canada.",
    description: [
      "PaySchool et SFE Connect permettent aux familles de régler les frais de scolarité en ligne, sans se déplacer, et aux établissements de suivre les encaissements en temps réel.",
      "Les deux plateformes partagent un socle technique Spring Boot / Next.js, adapté aux moyens de paiement et aux contraintes de chaque marché, au Cameroun comme au Canada.",
    ],
    features: [
      "Paiement des frais de scolarité en ligne",
      "Suivi des paiements par les établissements",
      "Reçus et historique des transactions",
      "Déploiement sur deux marchés : Cameroun et Canada",
    ],
    role: "Architecture et développement full-stack",
    stack: ["Next.js", "Spring Boot", "MySQL"],
    logos: [
      { src: "/images/projects/payschool/400x400ia-75.webp", alt: "Logo PaySchool" },
      { src: "/images/projects/sfe-connect/400x400ia-75.webp", alt: "Logo SFE Connect" },
    ],
    color: "#0ea5e9",
  },
  {
    slug: "adepa-sante",
    title: "ADEPA Santé",
    tag: "ONG · Santé mentale",
    tagline: "Informer et orienter en santé mentale.",
    summary:
      "Site de l'association ADEPA Santé (France, Luxembourg, Cameroun) : information, prévention et orientation en santé mentale pour les jeunes et leurs familles.",
    description: [
      "ADEPA Santé est une association active en France, au Luxembourg et au Cameroun. Son site est une plateforme d'information et d'orientation en santé mentale pour les jeunes et leurs familles.",
      "On y trouve des guides pratiques, les programmes de prévention en milieu scolaire, une offre de télésoin, l'agenda des événements et la mission humanitaire à Douala.",
      "Le site porte aussi la vie de l'association : espace bénévolat et partenariats, blog, newsletter et page de dons.",
    ],
    features: [
      "Guides pratiques et ressources",
      "Programmes de prévention en milieu scolaire",
      "Télésoin et agenda d'événements",
      "Espace bénévolat et partenariats",
      "Blog et newsletter",
      "Page de dons",
    ],
    role: "Conception et réalisation du site",
    stack: ["WordPress", "Site vitrine", "Blog", "Dons", "Newsletter"],
    href: "https://adepasante.org",
    logos: [],
    color: "#a855f7",
  },
];

export const workflow = [
  { title: "Cadrer", text: "Besoins, périmètre, feuille de route et estimation réaliste." },
  { title: "Concevoir", text: "Architecture, modèle de données, maquettes et choix techniques." },
  { title: "Construire", text: "Développement itératif, revues de code, tests et démos régulières." },
  { title: "Déployer", text: "CI/CD, VPS, monitoring et accompagnement après la mise en ligne." },
];
