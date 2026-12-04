// Tout le contenu du site au même endroit. Les valeurs entre [crochets] sont à remplacer.

export const PROFILE = {
  firstName: "Hermine",
  lastName: "AMOUZOUN",
  fullName: "Hermine Amouzoun",
  role: "Développeuse web & mobile",
  tagline:
    "Développeuse web & mobile, je conçois des sites et des applications fiables et évolutifs, et je crée les vidéos qui leur trouvent des utilisateurs.",
  email: "amouzounhermine4@gmail.com",
  phone: "+229 01 91 56 68 46",
  phoneHref: "tel:+2290191566846",
  whatsapp: "https://wa.me/2290191566846",
  city: "Cotonou",
  country: "Bénin",
  timezone: "Africa/Porto-Novo",
  goal: "me spécialiser en sécurité de l'IA",
  responseTime: "24 h",
  githubUser: "hermine-amz",
  links: {
    github: "https://github.com/hermine-amz",
    linkedin: "https://www.linkedin.com/in/[ton-profil]",
    nfcrafter: "https://nfcrafter.com",
  },
  cvFile: "/cv/CV_Hermine_AMOUZOUN_2026.pdf",
};

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/projets", label: "Projets" },
  { href: "/videos", label: "Vidéos" },
  { href: "/blog", label: "Blog" },
  { href: "/a-propos", label: "À propos" },
];

export const ROTATING_WORDS = ["automatiser", "apprendre", "créer", "livrer"];

/* ---------------- Projets ---------------- */
export type Project = {
  slug: string;
  title: string;
  context: string;
  category: string;
  filters: string[];
  year: string;
  summary: string;
  stack: string[];
  badge?: string;
  link?: string;
  hasCaseStudy?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "avis-geolocalises",
    title: "Avis géolocalisés anti-fraude",
    context: "Stage · Cashless Africa · Projet de fin de Licence",
    category: "Mobile · Web",
    filters: ["Web", "Mobile", "En entreprise"],
    year: "2026",
    summary:
      "Une application qui n'accepte que les avis des clients vraiment présents : scan du QR Code de la table, puis vérification de la position GPS.",
    stack: ["Flutter", "Laravel", "MySQL", "GPS", "QR Code"],
    badge: "Étude de cas",
    hasCaseStudy: true,
  },
  {
    slug: "nfcrafter",
    title: "NFCrafter",
    context: "Projet indépendant · en production",
    category: "Web",
    filters: ["Web", "Personnels"],
    year: "2025",
    summary:
      "Configurateur en ligne de solutions NFC personnalisées : l'utilisateur compose sa carte, le site génère la configuration automatiquement.",
    stack: ["React", "Next.js", "TypeScript", "SEO"],
    badge: "En ligne",
    link: "https://nfcrafter.com",
  },
  {
    slug: "plateforme-publicitaire",
    title: "Plateforme publicitaire dynamique",
    context: "Stage · Digit Consults · Licence 2",
    category: "Web",
    filters: ["Web", "En entreprise"],
    year: "2025",
    summary:
      "Les annonceurs publient leurs encarts ; le prix se calcule selon le nombre de mots et de médias, et le paiement passe par FedaPay.",
    stack: ["PHP", "JavaScript", "MySQL", "FedaPay"],
  },
  {
    slug: "api-cashless-africa",
    title: "API REST de Cashless Africa",
    context: "Stage professionnel · en cours",
    category: "Web · Back-end",
    filters: ["Web", "En entreprise"],
    year: "2026",
    summary:
      "Création d'API REST et optimisation des requêtes MySQL qui alimentent les applications web et mobiles de l'entreprise.",
    stack: ["Laravel", "PHP", "MySQL", "Docker"],
  },
  {
    slug: "pipeline-video",
    title: "Pipeline « fiche produit → vidéo »",
    context: "Projet personnel · automatisation",
    category: "Automatisation",
    filters: ["Automatisation", "Personnels"],
    year: "2025",
    summary:
      "Une fiche produit entre, une vidéo prête à publier sort : script, voix off, sous-titres et montage automatisés.",
    stack: ["Python", "FFmpeg", "Whisper"],
  },
  {
    slug: "portfolio",
    title: "Ce portfolio",
    context: "Projet personnel · 2026",
    category: "Web",
    filters: ["Web", "Personnels"],
    year: "2026",
    summary:
      "Conçu et développé de zéro : animations au scroll, mode bureau, et une assistante qui répond aux questions sur mon parcours.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Claude API"],
  },
];

export const PROJECT_FILTERS = ["Tous", "Web", "Mobile", "Automatisation", "En entreprise", "Personnels"];

/* ---------------- Parcours ---------------- */
export type Step = {
  kind: "Objectif" | "Expérience" | "Formation" | "Projet perso";
  period: string;
  title: string;
  place: string;
  desc: string;
  short?: string;
};

export const TIMELINE: Step[] = [
  {
    kind: "Objectif",
    period: "Prochaine étape · en préparation",
    title: "Ingénieure IA & sécurité de l'IA",
    place: "Bases en cybersécurité, puis spécialisation IA",
    desc: "Comprendre et sécuriser les systèmes d'IA : attaques par prompt injection, fuite de données, évaluation des modèles. Je partage mes apprentissages sur le blog.",
  },
  {
    kind: "Expérience",
    period: "Depuis avril 2026 · En cours",
    title: "Stagiaire professionnelle — développement web & mobile",
    short: "Stagiaire professionnelle",
    place: "Cashless Africa · Cotonou",
    desc: "Stage académique (avril – juillet 2026), puis professionnel. Application d'avis géolocalisés anti-fraude (Flutter, QR Code, GPS), API REST Laravel et optimisation MySQL.",
  },
  {
    kind: "Formation",
    period: "Oct. 2023 – Août 2026",
    title: "Licence en Analyse Informatique et Programmation",
    place: "ENEAM · Cotonou",
    desc: "Algorithmique avancée, systèmes d'information, bases de données, analyse de données, mathématiques appliquées.",
  },
  {
    kind: "Projet perso",
    period: "Projet indépendant",
    title: "NFCrafter — développeuse unique",
    short: "NFCrafter, développeuse unique",
    place: "nfcrafter.com",
    desc: "Interface React / Next.js optimisée SEO et configurateur en ligne de solutions NFC personnalisées.",
  },
  {
    kind: "Expérience",
    period: "Juin – Août 2025",
    title: "Stagiaire académique Full-Stack",
    short: "Stagiaire Full-Stack",
    place: "Digit Consults · Akpakpa",
    desc: "Plateforme publicitaire en PHP et JavaScript, calcul automatique du coût des encarts, paiement FedaPay.",
  },
  {
    kind: "Formation",
    period: "Juillet 2023",
    title: "Baccalauréat scientifique (série D)",
    place: "Collège Catholique Saint Jean-Baptiste · Cotonou",
    desc: "Mathématiques, sciences physiques et sciences de la vie.",
  },
];

export const KIND_STYLE: Record<Step["kind"], { bg: string; fg: string }> = {
  Objectif: { bg: "#FFFFFF", fg: "#7A3A6F" },
  Expérience: { bg: "#F4EAF3", fg: "#7A3A6F" },
  Formation: { bg: "#EAF0FB", fg: "#2F4F8F" },
  "Projet perso": { bg: "#FBF1E2", fg: "#8A5A12" },
};

/* ---------------- Compétences ---------------- */
export const SKILLS = [
  { name: "Développement web", items: ["Laravel", "PHP", "React", "Next.js", "Node.js", "TypeScript", "WordPress", "MySQL"] },
  { name: "Mobile", items: ["Flutter", "Dart", "GPS", "QR Code"] },
  { name: "Données & algorithmique", items: ["Python", "Algorithmique", "Statistiques"] },
  { name: "Création vidéo", items: ["Runway", "Kling", "ElevenLabs", "DaVinci Resolve", "CapCut", "FFmpeg"] },
  { name: "DevOps & outils", items: ["Docker", "Git", "GitHub", "Trello"] },
];

export const LANGUAGES = [
  { name: "Français", level: "langue maternelle" },
  { name: "Fon", level: "niveau élevé" },
  { name: "Anglais", level: "documentation technique" },
];

/* ---------------- Vidéos ---------------- */
export type Video = { slug: string; category: string; title: string; duration: string; format: string; tone: string };
export const VIDEOS: Video[] = [
  { slug: "aube", category: "Publicité produit", title: "Gourde isotherme « Aube »", duration: "0:24", format: "9:16 · Reels", tone: "#F4EAF3" },
  { slug: "studio-silens", category: "Avant / Après", title: "Écouteurs « Studio Silens »", duration: "0:18", format: "9:16 · Avant/Après", tone: "#E8DCE6" },
  { slug: "flowboard", category: "Démo d'app", title: "App SaaS « FlowBoard »", duration: "0:35", format: "9:16 · Démo", tone: "#EFE7EE" },
  { slug: "deployer", category: "Tutoriel", title: "Déployer en 3 étapes", duration: "0:42", format: "9:16 · Tutoriel", tone: "#DDBFD8" },
  { slug: "meridien", category: "Publicité produit", title: "Atelier Méridien · 16:9", duration: "0:30", format: "16:9 · Publicité", tone: "#EFE7EE" },
  { slug: "recherche-vocale", category: "Démo d'app", title: "Recherche vocale instantanée", duration: "0:20", format: "9:16 · Démo", tone: "#F4EAF3" },
  { slug: "prompts", category: "Coulisses", title: "Prompt naïf vs prompt structuré", duration: "0:38", format: "9:16 · Coulisses", tone: "#DDBFD8" },
  { slug: "presentation", category: "Coulisses", title: "Qui je suis, en 30 secondes", duration: "0:30", format: "9:16 · Présentation", tone: "#E8DCE6" },
];
export const VIDEO_FILTERS = ["Toutes", "Publicité produit", "Démo d'app", "Tutoriel", "Avant / Après", "Coulisses"];

export const VIDEO_METHOD = [
  { n: "01", title: "Brief & script", text: "Le produit, la cible, le format et l'objectif. Puis un script : accroche dans les 3 premières secondes, démonstration, appel à l'action." },
  { n: "02", title: "Storyboard", text: "Découpage plan par plan : durée, cadrage, mouvement de caméra et intention de chaque image." },
  { n: "03", title: "Production", text: "Génération des plans, voix off et musique. Je trie sans pitié : cohérence, netteté, respect de la charte." },
  { n: "04", title: "Montage & livraison", text: "Rythme, sous-titres synchronisés, sound design. Export dans tous les formats demandés, prêt à publier." },
];
export const VIDEO_TOOLS = ["Runway", "Kling", "ElevenLabs", "DaVinci Resolve", "CapCut", "FFmpeg", "Whisper"];

/* ---------------- Blog ---------------- */
export type Post = { slug: string; category: string; title: string; excerpt: string; minutes: number; date: string; tone: string };
export const POST_CATEGORIES: Record<string, { bg: string; fg: string }> = {
  Tutoriel: { bg: "#EAF0FB", fg: "#2F4F8F" },
  "Retour d'expérience": { bg: "#F4EAF3", fg: "#7A3A6F" },
  Comparatif: { bg: "#FBF1E2", fg: "#8A5A12" },
  "Carnet sécurité de l'IA": { bg: "#EEEAF7", fg: "#4B3F8F" },
};
export const POSTS: Post[] = [
  { slug: "qr-code-et-gps", category: "Retour d'expérience", title: "Vérifier qu'un client est vraiment sur place avec un QR Code et le GPS", excerpt: "Comment j'ai conçu la vérification de présence de mon projet de fin de Licence, et les pièges du GPS en intérieur.", minutes: 8, date: "[date]", tone: "#F4EAF3" },
  { slug: "pipeline-video", category: "Tutoriel", title: "Automatiser un pipeline « fiche produit → vidéo » avec Python, Whisper et FFmpeg", excerpt: "De la fiche produit à la vidéo sous-titrée, étape par étape, avec le code.", minutes: 12, date: "[date]", tone: "#EFE7EE" },
  { slug: "fedapay-php", category: "Tutoriel", title: "Intégrer le paiement FedaPay dans une application PHP", excerpt: "Créer une transaction, gérer le retour et sécuriser la confirmation côté serveur.", minutes: 7, date: "[date]", tone: "#E8DCE6" },
  { slug: "prompt-injection", category: "Carnet sécurité de l'IA", title: "Prompt injection : comprendre l'attaque avant de s'en protéger", excerpt: "Mes notes d'apprentissage : ce qu'est une injection de prompt, des exemples simples et les premières parades.", minutes: 6, date: "[date]", tone: "#EEEAF7" },
  { slug: "web-mobile-rapide", category: "Retour d'expérience", title: "Construire une application web & mobile rapide et accessible", excerpt: "Les principes que j'applique sur chaque projet, du choix de la stack au déploiement.", minutes: 9, date: "[date]", tone: "#F4EAF3" },
  { slug: "outils-video", category: "Comparatif", title: "Runway, Kling, ElevenLabs : quel outil pour quelle étape ?", excerpt: "Ce que chaque outil fait bien, ce qu'il fait mal, et comment je les combine.", minutes: 10, date: "[date]", tone: "#FBF1E2" },
  { slug: "bases-cybersecurite", category: "Carnet sécurité de l'IA", title: "Mes bases en cybersécurité : par où je commence", excerpt: "Le programme que je me suis fixé avant de me spécialiser en sécurité de l'IA.", minutes: 5, date: "[date]", tone: "#EEEAF7" },
];
export const POST_FILTERS = ["Tous", "Tutoriel", "Retour d'expérience", "Comparatif", "Carnet sécurité de l'IA"];

/* ---------------- Certifications ---------------- */
export const CERTS = [
  { name: "[Claude / IA — à obtenir]", issuer: "Anthropic Academy", date: "[date]", url: "#" },
  { name: "[Google AI Essentials]", issuer: "Google", date: "[date]", url: "#" },
  { name: "[Meta Front-End Developer]", issuer: "Meta", date: "[date]", url: "#" },
  { name: "[AWS Cloud Practitioner]", issuer: "AWS", date: "[date]", url: "#" },
];

/* ---------------- Contact ---------------- */
export const CONTACT_REASONS = ["Application web / mobile", "Automatisation", "Vidéo", "Stage ou emploi", "Autre"];
export const FAQ = [
  { q: "Travailles-tu à distance ?", a: "Oui. Je suis basée à Cotonou (GMT+1) et je travaille aussi avec des équipes à l'étranger, en visio et par écrit." },
  { q: "En combien de temps réponds-tu ?", a: "Sous 24 heures, souvent le jour même." },
  { q: "Es-tu disponible pour un stage ou un emploi ?", a: "Oui, je suis ouverte aux opportunités. Le plus simple : décris le poste dans le formulaire et joins le lien de l'offre." },
  { q: "Combien coûte un projet ?", a: "Ça dépend du besoin. Décris-le en quelques lignes, je te réponds avec une estimation claire et sans engagement." },
];
