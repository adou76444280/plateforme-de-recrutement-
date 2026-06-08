import { JobOffer, CandidateProfile, Candidacy, Message, AppNotification, CareerArticle } from "./types";

export const INITIAL_OFFERS: JobOffer[] = [
  {
    id: "job-1",
    title: "Développeur Full Stack React / Node.js",
    company: "DevTech Solutions",
    logo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=200&auto=format&fit=crop",
    description: "Nous recherchons un(e) Développeur(e) Full Stack passionné par React, Node.js et TypeScript pour rejoindre notre équipe agile. Vous participerez au développement de nouvelles fonctionnalités innovantes sur notre plateforme phare, de l'architecture backend à l'implémentation frontend haute性能.",
    requirements: [
      "Minimum 3 ans d'expérience pratique avec React et Node.js",
      "Bonne maîtrise de TypeScript, SQL (PostgreSQL) et NoSQL",
      "Familiarité avec Docker, Jest et les architectures Microservices",
      "Esprit d'équipe, esprit critique et autonomie",
      "Une sensibilité UX et design est un vrai plus"
    ],
    experience: "Intermédiaire",
    salaryMin: 45000,
    salaryMax: 60000,
    contractType: "CDI",
    location: "Paris, France",
    isRemote: "Hybride",
    deadline: "2026-07-15",
    isFeatured: true,
    isOpen: true,
    postedAt: "2026-06-01",
    category: "Ingénierie Logicielle"
  },
  {
    id: "job-2",
    title: "Product Designer UI/UX Senior",
    company: "Studio Pixel",
    logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?q=80&w=200&auto=format&fit=crop",
    description: "Studio Pixel crée des interfaces mobiles et web à couper le souffle pour des startups de la Silicon Valley. En tant que Senior Product Designer, vous dirigerez les phases de recherche utilisateur, concevrez des wireframes, réaliserez des prototypes interactifs et superviserez la direction artistique de nos produits clients.",
    requirements: [
      "5 ans et plus d'expérience en conception de produits numériques",
      "Maîtrise avancée de Figma, Adobe XD et des outils de prototypage rapide",
      "Portfolio solide démontrant vos processus de recherche, UX et UI soignée",
      "Capacité à communiquer vos idées de design en toute limpidité",
      "Anglais professionnel courant (clients internationaux)"
    ],
    experience: "Senior",
    salaryMin: 55000,
    salaryMax: 70000,
    contractType: "CDI",
    location: "Lyon, France",
    isRemote: "Télétravail",
    deadline: "2026-07-20",
    isFeatured: true,
    isOpen: true,
    postedAt: "2026-06-03",
    category: "Design & Produit"
  },
  {
    id: "job-3",
    title: "Chef de Projet Growth Marketing",
    company: "ScaleUp Digital",
    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=200&auto=format&fit=crop",
    description: "Vous êtes obsédé par les tunnels d'acquisition, le taux de conversion et le ROI ? ScaleUp cherche son nouveau leader Growth pour accélérer la croissance de notre offre B2B. Vous mettrez en place des campagnes multicanales (SEO, SEA, Social Ads, Automation) et analyserez les performances au microscope.",
    requirements: [
      "Expérience avérée en Growth Marketing B2B ou en e-commerce",
      "Expertise sur Google Analytics, Ads, HubSpot, LinkedIn Campaign Manager",
      "Solides compétences analytiques (A/B testing, data crunching)",
      "Créativité débordante pour itérer de nouvelles idées de croissance",
      "Culture du résultat et obsession du client"
    ],
    experience: "Intermédiaire",
    salaryMin: 40000,
    salaryMax: 50000,
    contractType: "CDI",
    location: "Bordeaux, France",
    isRemote: "Hybride",
    deadline: "2026-07-10",
    isFeatured: false,
    isOpen: true,
    postedAt: "2026-06-05",
    category: "Product & Marketing"
  },
  {
    id: "job-4",
    title: "Administrateur Devops Cloud GCP/AWS",
    company: "CloudSphere",
    logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=200&auto=format&fit=crop",
    description: "Rejoignez un acteur de pointe de l'intégration cloud. Votre mission sera de concevoir des architectures cloud hautement disponibles et sécurisées sur GCP et AWS, de configurer les pipelines CI/CD, d'assurer la supervision et de former les équipes de développement aux meilleures pratiques du cloud.",
    requirements: [
      "Maîtrise d'outils d'Infrastructure as Code comme Terraform",
      "Excellente connaissance de Docker et orchestration Kubernetes",
      "Expérience consolidée de CI/CD (GitHub Actions, GitLab CI)",
      "Certifications AWS ou GCP professionnelles sont vivement appréciées",
      "Capacité à résoudre des problèmes complexes sous contrainte de temps"
    ],
    experience: "Senior",
    salaryMin: 65000,
    salaryMax: 85000,
    contractType: "Freelance",
    location: "Nantes, France",
    isRemote: "Télétravail",
    deadline: "2026-08-01",
    isFeatured: true,
    isOpen: true,
    postedAt: "2026-06-06",
    category: "Infrastructure & Sec"
  },
  {
    id: "job-5",
    title: "Stage - Assistant Content Manager & SEO",
    company: "Editions du Futur",
    logo: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=200&auto=format&fit=crop",
    description: "Vous aimez écrire, analyser les tendances sur internet et façonner l'image de marque d'un média ? Nous proposons un stage formateur pour rédiger des contenus de qualité, optimiser notre SEO on-page et animer nos réseaux sociaux sous la supervision de notre Responsable Éditorial.",
    requirements: [
      "Étudiant en Communication, Journalisme, Marketing ou Lettres",
      "Excellentes qualités rédactionnelles et orthographe irréprochable",
      "Attrait pour le référencement naturel (SEO) et la dactylographie",
      "Bonne humeur et proactivité constante",
      "Une première expérience en blogging ou gestion de réseaux sociaux est appréciable"
    ],
    experience: "Junior",
    salaryMin: 12000, // Indemnités converties à l'équivalent annuel ou mensuel brut
    salaryMax: 18000,
    contractType: "Stage",
    location: "Marseille, France",
    isRemote: "Présentiel",
    deadline: "2026-06-30",
    isFeatured: false,
    isOpen: true,
    postedAt: "2026-06-07",
    category: "Communication & Redac"
  }
];

export const INITIAL_CANDIDATE: CandidateProfile = {
  id: "cand-1",
  name: "Thomas Dubois",
  jobTitle: "Ingénieur d'Études Web (Frontend / Full-stack)",
  photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop",
  experienceYears: 4,
  skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Next.js", "Docker", "PostgreSQL", "Git"],
  experiences: [
    {
      id: "exp-1",
      role: "Développeur React Senior",
      company: "InnovSoft Labs",
      duration: "Jan 2024 - Présent (2 ans)",
      description: "Conception et refonte d'interfaces de tableaux de bord financiers interactifs. Amélioration des performances de chargement de 35% grâce à la virtualisation de listes et au lazy-loading intelligent."
    },
    {
      id: "exp-2",
      role: "Développeur Full Stack Junior",
      company: "WebCreations Agency",
      duration: "Sept 2022 - Déc 2023 (1 an 4 mois)",
      description: "Développement d'applications Web e-commerce et de CMS personnalisés en Node.js et React. Collaboration étroite avec les équipes produit et UX."
    }
  ],
  education: [
    {
      id: "edu-1",
      diploma: "Master 2 en Ingénierie Informatique",
      school: "Université de Technologie de Compiègne (UTC)",
      year: "2022"
    },
    {
      id: "edu-2",
      diploma: "Licence Sciences Informatiques",
      school: "Sorbonne Université, Paris",
      year: "2020"
    }
  ],
  cvName: "Thomas_Dubois_CV_2026.pdf",
  coverLetterName: "Lettre_Motivation_Thomas_Dubois.pdf",
  portfolioUrl: "https://thomasdubois.dev",
  contact: {
    email: "thomas.dubois@mail.com",
    phone: "06 12 34 56 78",
    whatsapp: "+33612345678",
    linkedin: "linkedin.com/in/thomasdubois-dev"
  },
  savedJobs: ["job-1", "job-4"]
};

// Autre candidat prérempli pour démo recruteur
export const DEMO_CANDIDATES: CandidateProfile[] = [
  INITIAL_CANDIDATE,
  {
    id: "cand-2",
    name: "Amélie Laurent",
    jobTitle: "UI/UX Product Designer",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    experienceYears: 6,
    skills: ["Figma", "Design Systems", "Prototypage", "Recherche utilisateur", "Wireframing", "TailwindCSS"],
    experiences: [
      {
        id: "exp-3",
        role: "Lead UX Designer",
        company: "Creatives-On-Cloud",
        duration: "Mars 2023 - Présent",
        description: "Direction du design system pour 3 produits SaaS majeurs. Organisation de tests d'utilisabilité mensuels avec plus de 50 testeurs."
      },
      {
        id: "exp-4",
        role: "UI/UX Designer",
        company: "MediaStudio Agency",
        duration: "Jan 2020 - Fév 2023",
        description: "Création d'interfaces web et d'applications mobiles haut de gamme. Conception de chartes graphiques originales adoubées par les clients."
      }
    ],
    education: [
      {
        id: "edu-3",
        diploma: "Diplôme de Concepteur Artistique Numérique",
        school: "Gobelins, l'école de l'image (Paris)",
        year: "2019"
      }
    ],
    cvName: "Amelie_Laurent_Product_Designer_CV.pdf",
    portfolioUrl: "https://amelielaurent.design",
    contact: {
      email: "amelie.laurent@design.fr",
      phone: "07 43 21 00 99",
      whatsapp: "+33743210099",
      linkedin: "linkedin.com/in/amelielaurent-design"
    },
    savedJobs: ["job-2"]
  }
];

export const INITIAL_CANDIDACIES: Candidacy[] = [
  {
    id: "cand-offer-1",
    jobId: "job-1",
    jobTitle: "Développeur Full Stack React / Node.js",
    companyName: "DevTech Solutions",
    candidateId: "cand-1",
    candidateName: "Thomas Dubois",
    candidateJob: "Ingénieur d'Études Web (Frontend / Full-stack)",
    candidatePhoto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop",
    cvName: "Thomas_Dubois_CV_2026.pdf",
    coverLetterName: "Lettre_Motivation_Thomas_Dubois.pdf",
    status: "Entretien",
    appliedAt: "2026-06-03T14:32:00Z",
    notes: "Superbe profil technique. Thomas s'exprime très bien en français. Entretien technique planifié pour le 12 juin prochain !",
    aiScore: 92,
    aiFeedback: "Thomas Dubois est un excellent candidat pour ce poste. Il possède les compétences clés requises telles que React, TypeScript et Node.js. Son expérience correspond parfaitement au niveau intermédiaire et ses études confirment son haut niveau de qualification technique."
  },
  {
    id: "cand-offer-2",
    jobId: "job-2",
    jobTitle: "Product Designer UI/UX Senior",
    companyName: "Studio Pixel",
    candidateId: "cand-2",
    candidateName: "Amélie Laurent",
    candidateJob: "UI/UX Product Designer",
    candidatePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    cvName: "Amelie_Laurent_Product_Designer_CV.pdf",
    status: "Analyse",
    appliedAt: "2026-06-05T09:12:00Z",
    aiScore: 96,
    aiFeedback: "L'adéquation d'Amélie Laurent avec le profil recherché est exceptionnelle. Seniorité complète, maîtrise de Figma, et excellente formation. Ses compétences logicielles et d'animation d'ateliers concordent à 100% avec les exigences."
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: "msg-1",
    senderId: "recruiter-1",
    senderName: "Sarah (MRE Recruteur TalentLink)",
    senderRole: "recruiter",
    recipientId: "cand-1",
    content: "Bonjour Thomas, nous avons étudié votre dossier pour le poste de Développeur Full Stack et votre profil nous intéresse vivement. Seriez-vous disponible pour un premier échange téléphonique cette semaine ?",
    timestamp: "2026-06-04T10:15:00Z",
    read: true
  },
  {
    id: "msg-2",
    senderId: "cand-1",
    senderName: "Thomas Dubois",
    senderRole: "candidate",
    recipientId: "recruiter-1",
    content: "Bonjour Sarah, merci beaucoup pour votre retour positif ! Oui, je suis disponible ce jeudi après-midi à partir de 14h ou vendredi toute la journée. Quel créneau vous conviendrait le mieux ?",
    timestamp: "2026-06-04T10:45:00Z",
    read: true
  },
  {
    id: "msg-3",
    senderId: "recruiter-1",
    senderName: "Sarah (MRE Recruteur TalentLink)",
    senderRole: "recruiter",
    recipientId: "cand-1",
    content: "Parfait ! Bloquons jeudi à 15h00 pour un premier appel d'une vingtaine de minutes. Je vous appellerai directement sur le numéro indiqué dans votre profil. À jeudi !",
    timestamp: "2026-06-04T11:00:00Z",
    read: false
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif-1",
    userId: "cand-1",
    title: "Statut mis à jour",
    message: "Votre candidature chez DevTech Solutions est passée au statut : Entretien programmé.",
    timestamp: "2026-06-04T11:02:00Z",
    read: false,
    type: "interview"
  },
  {
    id: "notif-2",
    userId: "cand-1",
    title: "Nouveau message",
    message: "Le recruteur de TalentLink vous a envoyé un nouveau message.",
    timestamp: "2026-06-04T11:00:00Z",
    read: false,
    type: "info"
  },
  {
    id: "notif-3",
    userId: "recruiter",
    title: "Nouvelle candidature reçue",
    message: "Amélie Laurent a postulé au poste de Product Designer UI/UX Senior.",
    timestamp: "2026-06-05T09:12:00Z",
    read: false,
    type: "success"
  }
];

export const CAREER_ARTICLES: CareerArticle[] = [
  {
    id: "art-1",
    title: "Comment optimiser son CV en 2026 pour passer les filtres d'IA et de recruteurs",
    summary: "Découvrez les astuces incontournables de mise en page, de sémantique et de mots-clés essentiels pour décrocher un entretien à coup sûr dans le nouveau paradigme du recrutement.",
    content: "Le marché de l'emploi en 2026 est plus dynamique que jamais, caractérisé par une utilisation accrue des systèmes d'analyse automatique basés sur l'intelligence artificielle pour trier les candidatures. \n\nPour surclasser la concurrence: \n1. Utilisez des termes techniques précis correspondants strictement à l'annonce. \n2. Évitez les graphiques trop complexes impossibles à lire pour un parseur de fichiers. \n3. Privilégiez des structures de sections limpides et découpées. \n\nUn CV doit refléter vos réalisations chiffrées de manière claire, pour le plus grand bonheur des recruteurs humains également !",
    category: "Conseil de CV",
    author: "Sophie Dumont, Coach Carrière",
    readTime: "4 min",
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=400&auto=format&fit=crop",
    date: "12 Mai 2026"
  },
  {
    id: "art-2",
    title: "Négocier son salaire de développeur : la stratégie gagnante étape par étape",
    summary: "Parler argent n'est jamais aisé. Apprenez à évaluer précisément votre valeur sur le marché français, à poser les bonnes questions et à formuler des propositions valorisantes.",
    content: "Négocier son salaire initial implique de comprendre les grilles de salaire du marché, mais surtout de savoir justifier chaque euro demandé par la valeur créée pour l'entreprise. \n\nCommencez par mener une veille approfondie, valorisez votre panel de compétences doubles (par exemple technique + produit), et manifestez un enthousiasme professionnel inébranlable. L'argent suit la valeur !",
    category: "Négociation",
    author: "Marc Duval, Directeur Recrutement",
    readTime: "6 min",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
    date: "28 Mai 2026"
  },
  {
    id: "art-3",
    title: "Télétravail total ou hybride : quel format est vraiment fait pour vous ?",
    summary: "Analyse croisée des avantages de la liberté géographique face au besoin d'émulation collective et de lien social en entreprise en 2026.",
    content: "Le télétravail s'est largement démocratisé. Toutefois, l'hybride s'affirme comme le modèle le plus équilibré pour la majorité des talents et des recruteurs en France. Le présentiel garde une vertu cruciale pour le brainstorming, l'onboarding et l'esprit festif de cohésion de groupe.",
    category: "Style de Vie",
    author: "Héloïse Meyer, Consultante RH",
    readTime: "5 min",
    imageUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
    date: "02 Juin 2026"
  }
];
