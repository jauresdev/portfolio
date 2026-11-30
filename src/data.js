// Contenu principal du portfolio de Jaurès Dambadé.
// Les projets et informations peuvent être modifiés depuis ce fichier.

export const profil = {
  nom: "Jaurès Dambadé",
  titre: "Informatique de gestion · Data & Développement web",
  disponibilite: "Ouvert aux missions freelance et opportunités à distance",
  accroche:
    "Je transforme les besoins en solutions numériques. Diplômé en informatique de gestion, je travaille sur la collecte et l'organisation des données, le développement web et l'analyse avec Python et Pandas.",
  email: "jauresdambade@gmail.com",
  telephone: "+229 01 49 33 58 72",
  whatsapp: "2290149335872",
  github: "https://github.com/jauresdev",
  linkedin: "https://www.linkedin.com/in/jaures-dambade-18b26541b/",
  cv: null,
}

export const apropos = {
  paragraphes: [
    "Je m'appelle Jaurès Dambadé, diplômé d'une licence professionnelle en informatique de gestion à l'Institut Universitaire de Technologie de Parakou. Je m'intéresse à la manière dont les technologies peuvent simplifier les activités des organisations et améliorer la gestion de l'information.",
    "Actuellement en stage professionnel chez UTC Service, je participe à la préparation de projets web en collectant et en organisant les informations nécessaires à leur réalisation. En parallèle, je développe mes compétences en Python, Pandas et analyse de données, tout en continuant à concevoir des applications web.",
    "J'aime apprendre en construisant : plusieurs projets personnels et réalisés pour des organisations m'ont permis de mettre en pratique mes connaissances, de comprendre des besoins concrets et de progresser dans la réalisation de solutions numériques.",
  ],
  infos: [
    { label: "Formation", valeur: "Licence professionnelle en informatique de gestion" },
    { label: "Établissement", valeur: "Institut Universitaire de Technologie de Parakou" },
    { label: "Expérience actuelle", valeur: "Stage professionnel — UTC Service" },
    { label: "Localisation", valeur: "Bénin" },
  ],
  cartes: [
    {
      icone: "database",
      titre: "Collecte & gestion des données",
      texte: "Collecter, structurer et organiser des informations utiles à la préparation de projets et à la prise de décision.",
    },
    {
      icone: "chart",
      titre: "Python & analyse de données",
      texte: "Manipuler et nettoyer des jeux de données avec Python, Pandas et NumPy, puis en extraire des informations utiles.",
    },
    {
      icone: "code",
      titre: "Développement web",
      texte: "Concevoir des interfaces et des applications web en mobilisant les technologies front-end et back-end.",
    },
  ],
}

export const competences = [
  {
    groupe: "Data & programmation",
    description: "Manipulation et préparation des données",
    items: [
      { nom: "Python", niveau: "Intermédiaire" },
      { nom: "Pandas", niveau: "Avancé" },
      { nom: "NumPy", niveau: "Pratique" },
      { nom: "SQL / MySQL", niveau: "En apprentissage" },
    ],
  },
  {
    groupe: "Développement web",
    description: "Création d'applications et de sites web",
    items: [
      { nom: "PHP", niveau: "Intermédiaire" },
      { nom: "HTML & CSS", niveau: "Pratique" },
      { nom: "JavaScript", niveau: "Bases pratiques" },
      { nom: "React", niveau: "En apprentissage" },
    ],
  },
  {
    groupe: "Outils & communication",
    description: "Production de documents et collaboration",
    items: [
      { nom: "Microsoft Word", niveau: "Avancé" },
      { nom: "Français", niveau: "Courant" },
      { nom: "Anglais", niveau: "B2 · EF SET" },
      { nom: "Git & GitHub", niveau: "Pratique" },
    ],
  },
]

export const projets = [
  {
    nom: "IRSBAC",
    categorie: "Application de gestion",
    description:
      "Conception et réalisation d'une plateforme web de gestion des étudiants pour l'IRSBAC, avec génération automatique de documents administratifs. Ce projet constitue le sujet de mon mémoire de licence.",
    technologies: ["PHP", "Laravel", "MySQL", "Tailwind CSS"],
    statut: "En ligne",
    type: "academic",
    demo: "https://irsbac-gestion.free.je/admin/login",
    github: "",
    accent: "violet",
    initiales: "IR",
  },
  {
    nom: "IliAuto",
    categorie: "Site web automobile",
    description:
      "Site web de présentation d'une activité automobile : mise en valeur des véhicules et présentation des services proposés par un concessionnaire automobile ou un garagiste.",
    technologies: ["React", "Vite", "PHP", "MySQL"],
    statut: "En ligne",
    type: "client",
    demo: "https://iliauto.site.je/",
    github: "https://github.com/jauresdev/iliauto",
    accent: "cyan",
    initiales: "IA",
  },
  {
    nom: "Biz&Troc",
    categorie: "Plateforme web",
    description:
      "Marketplace d'achat, de vente et d'échange d'objets qui ont encore de la valeur. Un seul but : donner une seconde vie aux objets. Projet déployé et accessible en ligne.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    statut: "En ligne",
    type: "personal",
    demo: "https://bizztroc.pythonanywhere.com",
    github: "",
    accent: "orange",
    initiales: "BT",
  },
  {
    nom: "MecannoConnect",
    categorie: "Projet en développement",
    description:
      "Plateforme de mise en relation entre automobilistes et garages. À terme, elle vise à bâtir un écosystème mécanique qui facilite la recherche d'un technicien professionnel. Pas encore déployée.",
    technologies: ["Développement web"],
    statut: "En développement",
    type: "personal",
    demo: "",
    github: "https://github.com/jauresdev/mecanoConnect",
    accent: "green",
    initiales: "MC",
  },
  {
    nom: "Autowebsolutions",
    categorie: "Portfolio commercial",
    description:
      "La plateforme présente des offres de services web pour les professionnels de l'automobile. Elle met en avant des offres de conception de site vitrines afin d'assurer la présence en ligne des concessionnaires et garagistes.",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS","React"],
    statut: "En ligne",
    type: "personal",
    demo: "https://autowebsolution.vercel.app",
    github: "https://github.com/jauresdev/autowebsolution",
    accent: "cyan",
    initiales: "AS",
  }
]

// Étapes d'avancement d'un projet à venir (index utilisé par "etape" ci-dessous).
export const etapes = ["Idée", "Spécifications", "Conception", "Développement", "Lancement"]

// Feuille de route : projets planifiés, classés par échéance.
// "etape" = étape actuelle (0 à 4) — modifiez-la au fil de l'avancement.
export const projetsAVenir = [
  {
    nom: "DataViz Express",
    categorie: "Analyse & visualisation de données",
    description:
      "Application web pour importer des fichiers CSV/Excel et obtenir en quelques secondes des synthèses visuelles et des indicateurs clés, sans écrire de code.",
    technologies: ["Python", "Pandas", "FastAPI", "React", "Recharts"],
    horizon: "T1 2027",
    etape: 1,
    accent: "cyan",
    initiales: "DV",
  },
  {
    nom: "Prix alimentaires au Bénin",
    categorie: "Analyse de données",
    description:
      "Analyse de l'évolution des prix des produits alimentaires au Bénin : collecte et nettoyage des données, étude des tendances dans le temps et visualisations pour mieux comprendre les variations de prix.",
    technologies: ["Python", "Pandas", "NumPy", "Visualisation de données"],
    horizon: "T2 2027",
    etape: 2,
    accent: "violet",
    initiales: "PA",
  },
  {
    nom: "AutoCare Digital",
    categorie: "Service web & mobile automobile",
    description:
      "Carnet d'entretien numérique avec rappels d'échéances et suivi des réparations. Il complète l'écosystème IliAuto et MecannoConnect.",
    technologies: ["React (PWA)", "Node.js", "MySQL", "API REST"],
    horizon: "T3 2027",
    etape: 0,
    accent: "orange",
    initiales: "AD",
  },
]
