import type { Locale } from "i18n:astro"

// Contenu de la section Expérience. Gardé hors des fichiers de traduction :
// i18next infère un type littéral de tout le JSON, et une quinzaine d'entrées rendaient
// cette inférence trop profonde pour astro check.

export type Job = {
  /** Onglet : rôle court, puis « entreprise · années » en plus discret */
  tab: { role: string; meta: string }
  title: string
  /** [début, fin] */
  time: [string, string]
  /** HTML autorisé */
  description: string
  /** Puces, HTML autorisé */
  list: string[]
  /** Technos, affichées sur une ligne ; vide pour les postes non tech */
  stack: string[]
  /** Postes successifs chez un même employeur, affichés dans un seul onglet */
  roles?: Role[]
}

export type Role = Pick<Job, "title" | "time" | "description" | "list">

export const experience: Record<Locale, Job[]> = {
  fr: [
    {
      tab: { role: "Product Manager & Builder", meta: "TANDEM · 2026 – auj." },
      title: "Product Manager & Builder — TANDEM",
      time: ["Août 2026", "Maintenant"],
      description:
        "Product Management : Discovery et Delivery en cours, Growth & Scale à venir.",
      list: [
        'Développement en autonomie du site de l\'association (<a href="https://tndm.fr" target="_blank" rel="noopener noreferrer">tndm.fr</a>) et de l\'app (<a href="https://chatvote.org/" target="_blank" rel="noopener noreferrer">chatvote.org</a>) en frameworks JavaScript récents (Next & Astro)',
        "Minimalisation de la data récoltée et utilisée, sécurisation par design, réduction des dépendances, simplification",
        "TDD, audits et boucles d'amélioration",
        "Uniformisation de la charte graphique et conception de l'UX/UI sur les deux interfaces",
        "Mise en place des politiques de confidentialité",
        'Interfaçage avec <a href="https://www.zaq.ai/" target="_blank" rel="noopener noreferrer">ZAQ AI</a> pour la gestion du chat',
      ],
      stack: [
        "Astro",
        "Next.js (React)",
        "TypeScript",
        "PostgreSQL",
        "OCR, ETL & RAG",
      ],
    },
    {
      tab: { role: "PM & Dev Full Stack", meta: "Freelance · 2025 – auj." },
      title: "Product Manager & Développeur Full Stack — Freelance",
      time: ["Juin 2025", "Maintenant"],
      description: "",
      list: [
        "Développement de site e-commerce",
        "Contribution au développement du SaaS d'une startup dans le milieu social",
        "User research, UX Design, conception, gestion de projets et conseil",
      ],
      stack: [
        "Next.js (React)",
        "Payload CMS",
        "PandaCSS",
        "PostgreSQL",
        "Stripe",
      ],
    },
    {
      tab: { role: "Product Manager", meta: "Dcrypte · 2025 – 2026" },
      title: "Product Manager — Dcrypte (SaaS Datahouse)",
      time: ["Septembre 2025", "Janvier 2026"],
      description:
        'Piloté en autonomie totale la création de nouveaux modules de gestion pour les associations à missions pénales du SaaS <a href="https://www.dcrypte.fr/data-house/" target="_blank" rel="noopener noreferrer">Datahouse</a>, de la réponse à l\'appel d\'offres (remporté en exclusivité) jusqu\'à la livraison.<br><br><strong>Résultats :</strong> livraison dans les temps malgré un planning contraint (4 mois) ; +30 % d\'ARR pour Dcrypte et ouverture d\'un nouveau segment de marché ; satisfaction client totale, avec 3 nouveaux prospects apportés par ce client dans le mois suivant la livraison.',
      list: [
        "Recherche utilisateur et conception UX/UI (Figma), rédaction des spécifications fonctionnelles",
        "Management du backlog produit d'une équipe de 3 développeurs : priorisation, refinement, user stories, sprints hebdomadaires",
        "Préparation des données client et pipelines ETL pour l'intégration finale sur MongoDB Atlas",
      ],
      stack: ["Figma", "MongoDB Atlas", "ETL", "CI/CD sur Azure DevOps"],
    },
    {
      tab: { role: "Développeur Fullstack", meta: "APMF · 2024 – 2025" },
      title: "Développeur Fullstack — APMF",
      time: ["Novembre 2024", "Juillet 2025"],
      description:
        'En collaboration avec le CTO et une équipe de 2 développeurs, pilotage de la refonte complète du site du client (<a href="https://www.apmf.fr" target="_blank" rel="noopener noreferrer">apmf.fr</a>) puis de sa boutique en ligne : conception produit (UX/UI Figma), spécifications fonctionnelles et techniques, développement (Next.js, Payload CMS, paiement Stripe).<br><br><strong>Résultats :</strong>',
      list: [
        "Autant de souscriptions et ventes générées en 1 mois qu'en 14 mois auparavant (sans paid media ni SEA)",
        "Automatisation des process de souscription",
        "Passage de 60 % à 90 % des paiements d'adhésion par carte bancaire (et donc autant de simplification de la gestion backoffice des souscriptions)",
      ],
      stack: [
        "Next.js (React)",
        "Payload CMS",
        "PandaCSS",
        "Stripe",
        "Figma",
        "CI/CD sur Vercel",
      ],
    },
    {
      tab: { role: "Formation Dev Web", meta: "Oclock · 2023 – 2024" },
      title: "Formation Développeur Web — Oclock",
      time: ["Décembre 2023", "Juin 2024"],
      description:
        '798 heures intensives sur 5 mois + projet de fin d\'étude et passage du Titre Professionnel. <a href="https://www.oclock.io" target="_blank" rel="noopener noreferrer">oclock.io</a>',
      list: [
        "HTML5/CSS3",
        "JavaScript : React.js, Node.js",
        "Git",
        "POO",
        "SQL, Sequelize, MongoDB",
        "API REST",
        "Redis",
        "Spécialisation sur le frontend avec React",
        "Titre Professionnel DWWM obtenu en mai 2025",
      ],
      stack: [],
    },
    {
      tab: { role: "Directeur Conseil Senior", meta: "Razorfish · 2023" },
      title: "Directeur Conseil Senior — Razorfish Paris (Groupe Publicis)",
      time: ["Avril 2023", "Septembre 2023"],
      description:
        "Client : Nissan AMIEO (Afrique, Moyen-Orient, Inde, Europe & Océanie).<br><br>Partenariat avec les expertise leads de Razorfish pour piloter la création de valeur end-to-end sur la région Nissan AMIEO et auprès du comité de direction de l'agence (Agency Leadership Team).",
      list: [],
      stack: [],
    },
    {
      tab: {
        role: "Directeur Conseil Senior",
        meta: "Wunderman Thompson · 2018 – 2023",
      },
      title: "Directeur Conseil Senior — Wunderman Thompson France",
      time: ["Mai 2018", "Mars 2023"],
      description: "",
      list: [],
      stack: [],
      roles: [
        {
          title: "Client Microsoft",
          time: ["Juillet 2020", "Mars 2023"],
          description: "Area Team Lead pour le marché français.",
          list: [
            "Réinternalisation de l'équipe dédiée à l'agence mi-2020 et montée en charge de 8 à 23 personnes, managées au quotidien",
            "Pilotage des projets, scopes et delivery sur les campagnes, événements, la data et l'ensemble du social media de Microsoft France",
            "Coordination stratégique avec les décideurs clés chez Microsoft",
            "Suivi des KPIs, reporting interne et client, création et animation de revues trimestrielles",
            "Coordination avec la communauté globale Wunderman Thompson (1 000+ personnes)",
          ],
        },
        {
          title: "Client MSD France (Merck Sharp & Dohme)",
          time: ["Janvier 2020", "Décembre 2021"],
          description:
            "<strong>Résultats :</strong> KPI de delivery 48-72h tenu ; baisse des coûts de plus de 30 % par rapport au scope des agences précédentes ; qualité des productions nettement améliorée et uniformisation de la plateforme de marque sur tous les supports ; visibilité totale du client sur la chaîne de production grâce à un point de contact unique.",
          list: [
            "Création ex-nihilo d'une agence interne de 8 personnes dédiées, in-house chez le client, en coordination avec les équipes de l'agence (stratégie, création, production)",
            "Consolidation chez un seul partenaire de toute la production print et digital d'un laboratoire pharmaceutique qui travaillait auparavant avec 4 agences différentes",
            "Création from scratch de tous les process, workflows et systèmes de coordination des briefs",
          ],
        },
        {
          title: "Client FCA (Fiat Chrysler Automobiles)",
          time: ["Mai 2018", "Décembre 2019"],
          description:
            "Zones géographiques : France, Maroc, Belgique, Pays-Bas & Luxembourg.",
          list: [
            "Management d'un hub de 23 collaborateurs (chefs de projet, community managers, webdesigners) au service de 5 marchés",
            "Garant de la relation avec les décideurs côté client",
            "Gestion financière du compte : négociation des contrats, devis, suivi de marge et projections",
            "Analyse des besoins clients et définition de la stratégie sur les prestations offertes",
            "Pilotage du delivery, coordination et suivi des jalons ; contrôle et analyse de la performance des campagnes",
          ],
        },
      ],
    },
    {
      tab: {
        role: "Consultant digital senior",
        meta: "Freelance · 2017 – 2018",
      },
      title: "Consultant senior en stratégie & exécution digitale — Freelance",
      time: ["Juin 2017", "Mai 2018"],
      description:
        "Clients : Haribo France, Lactel & Groupe Lactalis, Makolab France & Pologne.",
      list: [
        "Recommandations stratégiques et stratégies de communication digitale",
        "Direction de projets et coordination d'acteurs pluridisciplinaires",
        "UX/UI et conception de POC (proof of concept)",
        "Newbiz et structuration d'offre d'agence digitale",
      ],
      stack: [],
    },
    {
      tab: { role: "Solution Manager", meta: "Altran · 2016 – 2017" },
      title: "Solution Manager, Expertise Center Digital — Altran France",
      time: ["Février 2016", "Mai 2017"],
      description:
        "Au sein d'une « task-force » digital, en charge de développer l'offre d'Altran sur le digital et de la promouvoir auprès de ses clients et prospects.<br><br>Missions de consulting sur la stratégie digitale des clients et prospects d'Altran (SNCF, Auchan, Nissan, PSA, etc.) :",
      list: [
        "Réponses à appel d'offres, dossiers techniques",
        "Structuration de l'offre et recommandations stratégiques",
      ],
      stack: [],
    },
    {
      tab: { role: "Brand Digital Manager", meta: "Škoda · 2012 – 2016" },
      title: "Brand Digital Manager — Volkswagen Group France (marque Škoda)",
      time: ["Octobre 2012", "Février 2016"],
      description:
        "Responsable de la stratégie digitale de la marque, de sa réalisation et de la coordination internationale avec les trois maisons mères.",
      list: [
        "Responsable de l'intégralité des supports digitaux : sites web, outils et plateformes de la marque et de son réseau de distributeurs",
        "Plans média et campagnes 360, ATL & BTL, réseaux sociaux officiels",
        "Mesures et suivi de la performance (trafic, génération de leads, e-notoriété, image de marque)",
        "Supervision des agences digitale et média : création, stratégie, plan média, campagnes d'acquisition",
        "Innovation et création de dispositifs de communication émergents (impression 3D, activation digitale au Tour de France) — 3 campagnes primées",
        "Gestion de crise sur le périmètre digital de la marque en 2015",
      ],
      stack: [],
    },
    {
      tab: { role: "Responsable Pôle eCRM", meta: "Renault · 2012" },
      title: "Responsable Pôle eCRM, MyRenault — Renault Digital",
      time: ["Mars 2012", "Octobre 2012"],
      description:
        "Gestion d'une équipe de consultants qui répondait aux besoins en AMOA du client sur la plateforme digitale dédiée à ses clients (MyRenault).",
      list: [
        "Pilotage en AMOA de l'agence",
        "Rédaction des spécifications fonctionnelles, recette technique et fonctionnelle",
        "Prise en compte des spécificités de chaque marché pour intégration au développement",
        "Actions pour l'amélioration de l'expérience utilisateur (design, ergonomie, parcours)",
        "Coordination de l'équipe de consultants avec le client",
      ],
      stack: [],
    },
    {
      tab: {
        role: "Chef de projets déploiement",
        meta: "Renault · 2010 – 2012",
      },
      title:
        "Chef de Projets Déploiement & Coordination Pays, Digital Factory — Renault Digital",
      time: ["Mai 2010", "Mars 2012"],
      description:
        "Chargé du déploiement et de l'animation de la plateforme internet internationale de Renault dans les marchés émergents et à fort potentiel. Coordination et support en autonomie de plus de 30 pays (Asie, Afrique, Amérique Latine).",
      list: [
        "Déploiement et coordination de la stratégie d'unification de l'identité visuelle du client dans le monde",
        "Coordination de dispositifs de lancement produit (minisites)",
        "Gestion AMOA de l'agence et des fournisseurs de contenu",
        "Déploiement d'un outil de mesure de la performance digitale (Nedstat-ComScore, Google Analytics)",
      ],
      stack: [],
    },
    {
      tab: {
        role: "Assistant chef de projets CRM",
        meta: "Toyota · 2008 – 2009",
      },
      title: "Assistant Chef de Projets CRM — Toyota France",
      time: ["Janvier 2008", "Septembre 2009"],
      description:
        "Services CRM, Fidélisation Clients & Après-Vente (apprentissage ESSEC).",
      list: [
        "Bases de données : requêtes, profiling, stratégies d'enrichissement, data-mining",
        "Co-construction des stratégies CRM, satisfaction et fidélisation clients",
        "Gestion du site clients et coordination des contenus (digital et print)",
        "Animation du réseau de concessionnaires : outils, suivi de performance, stratégies CRM locales",
      ],
      stack: [],
    },
  ],
  en: [
    {
      tab: { role: "Product Manager & Builder", meta: "TANDEM · 2026 – now" },
      title: "Product Manager & Builder — TANDEM",
      time: ["August 2026", "Present"],
      description:
        "Product Management: Discovery and Delivery in progress, Growth & Scale coming next.",
      list: [
        'Built, single-handedly, the association\'s website (<a href="https://tndm.fr" target="_blank" rel="noopener noreferrer">tndm.fr</a>) and app (<a href="https://chatvote.org/" target="_blank" rel="noopener noreferrer">chatvote.org</a>) using modern JavaScript frameworks (Next & Astro)',
        "Data minimization, security by design, reduced dependencies, simplification",
        "TDD, audits, and continuous improvement loops",
        "Unified the visual identity and designed the UX/UI across both interfaces",
        "Set up the privacy policies",
        'Integrated <a href="https://www.zaq.ai/" target="_blank" rel="noopener noreferrer">ZAQ AI</a> to power the chat',
      ],
      stack: [
        "Astro",
        "Next.js (React)",
        "TypeScript",
        "PostgreSQL",
        "OCR, ETL & RAG",
      ],
    },
    {
      tab: { role: "PM & Full Stack Dev", meta: "Freelance · 2025 – now" },
      title: "Product Manager & Full Stack Developer — Freelance",
      time: ["June 2025", "Present"],
      description: "",
      list: [
        "E-commerce website development",
        "Contributed to building the SaaS product of a social-sector startup",
        "User research, UX design, product design, project management, and consulting",
      ],
      stack: [
        "Next.js (React)",
        "Payload CMS",
        "PandaCSS",
        "PostgreSQL",
        "Stripe",
      ],
    },
    {
      tab: { role: "Product Manager", meta: "Dcrypte · 2025 – 2026" },
      title: "Product Manager — Dcrypte (Datahouse SaaS)",
      time: ["September 2025", "January 2026"],
      description:
        'Led, end-to-end and fully autonomously, the build of new case-management modules for criminal-justice-mandated nonprofits on the <a href="https://www.dcrypte.fr/data-house/" target="_blank" rel="noopener noreferrer">Datahouse</a> SaaS platform — from winning the RFP (exclusive award) to delivery.<br><br><strong>Results:</strong> delivered on time despite a tight 4-month deadline; +30% ARR for Dcrypte and entry into a brand-new market segment; full client satisfaction, with 3 new prospects referred by this client within a month of delivery.',
      list: [
        "User research and UX/UI design (Figma), authored functional specifications",
        "Owned the product backlog for a team of 3 developers: prioritization, refinement, user stories, weekly sprints",
        "Prepared client data and ETL pipelines for the final integration into MongoDB Atlas",
      ],
      stack: ["Figma", "MongoDB Atlas", "ETL", "CI/CD on Azure DevOps"],
    },
    {
      tab: { role: "Fullstack Developer", meta: "APMF · 2024 – 2025" },
      title: "Fullstack Developer — APMF",
      time: ["November 2024", "July 2025"],
      description:
        'In collaboration with the CTO and a team of 2 developers, led a full redesign of the client\'s website (<a href="https://www.apmf.fr" target="_blank" rel="noopener noreferrer">apmf.fr</a>), then of the online store: product design (UX/UI in Figma), functional and technical specs, development (Next.js, Payload CMS, Stripe payments).<br><br><strong>Results:</strong>',
      list: [
        "As many subscriptions and sales generated in 1 month as in the previous 14 months (with no paid media or SEA)",
        "Automated subscription processes",
        "Card payments for memberships raised from 60% to 90%, simplifying back-office subscription management just as much",
      ],
      stack: [
        "Next.js (React)",
        "Payload CMS",
        "PandaCSS",
        "Stripe",
        "Figma",
        "CI/CD on Vercel",
      ],
    },
    {
      tab: { role: "Web Dev Training", meta: "Oclock · 2023 – 2024" },
      title: "Fullstack JS Web Developer Training — Oclock",
      time: ["December 2023", "June 2024"],
      description:
        '798 intensive hours over 5 months + end-of-studies project and Professional Title certification. <a href="https://www.oclock.io" target="_blank" rel="noopener noreferrer">oclock.io</a>',
      list: [
        "HTML5/CSS3",
        "JavaScript: React.js, Node.js",
        "Git",
        "OOP",
        "SQL, Sequelize, MongoDB",
        "REST API",
        "Redis",
        "Frontend specialization with React",
        "Professional Title DWWM obtained in May 2025",
      ],
      stack: [],
    },
    {
      tab: { role: "Senior Client Director", meta: "Razorfish · 2023" },
      title: "Senior Client Director — Razorfish Paris (Publicis Group)",
      time: ["April 2023", "September 2023"],
      description:
        "Client: Nissan AMIEO (Africa, Middle East, India, Europe & Oceania).<br><br>Partnered with Razorfish's expertise leads to drive end-to-end value for the Nissan AMIEO region and the Agency Leadership Team.",
      list: [],
      stack: [],
    },
    {
      tab: {
        role: "Senior Client Director",
        meta: "Wunderman Thompson · 2018 – 2023",
      },
      title: "Senior Client Director — Wunderman Thompson France",
      time: ["May 2018", "March 2023"],
      description: "",
      list: [],
      stack: [],
      roles: [
        {
          title: "Microsoft account",
          time: ["July 2020", "March 2023"],
          description: "Area Team Lead for the French market.",
          list: [
            "Brought the dedicated account team back in-house in mid-2020 and scaled it from 8 to 23 people, managed day-to-day",
            "Directed projects, scopes, and delivery across campaigns, events, data, and all of Microsoft France's social media",
            "Coordinated strategically with key client decision-makers at Microsoft",
            "Tracked KPIs, ran internal and client reporting, created and led quarterly business reviews",
            "Coordinated with the wider Wunderman Thompson community (1,000+ people)",
          ],
        },
        {
          title: "MSD France account (Merck Sharp & Dohme)",
          time: ["January 2020", "December 2021"],
          description:
            "<strong>Results:</strong> hit a 48–72h delivery KPI; cut costs by more than 30% versus the previous agency scope; markedly improved production quality and unified the brand platform across all materials; gave the client full visibility into the production chain through a single point of contact.",
          list: [
            "Built an in-house agency from scratch — 8 dedicated staff working on-site at the client — in coordination with the agency's own teams (strategy, creative, production)",
            "Consolidated all print and digital production for a pharmaceutical company, previously split across 4 different agencies, into a single partner",
            "Designed all processes, workflows, and brief-coordination systems from the ground up",
          ],
        },
        {
          title: "FCA account (Fiat Chrysler Automobiles)",
          time: ["May 2018", "December 2019"],
          description:
            "Geographic scope: France, Morocco, Belgium, Netherlands & Luxembourg.",
          list: [
            "Managed a hub of 23 people (project managers, community managers, web designers) serving 5 markets",
            "Primary point of contact for client-side decision-makers",
            "Owned the account's financial management: contract negotiation, quotes, margin tracking and projections",
            "Analyzed client needs and defined strategy for the services offered",
            "Oversaw delivery, coordination and milestone tracking; monitored and analyzed campaign performance",
          ],
        },
      ],
    },
    {
      tab: {
        role: "Senior Digital Consultant",
        meta: "Freelance · 2017 – 2018",
      },
      title: "Freelance Senior Digital Strategy & Execution Consultant",
      time: ["June 2017", "May 2018"],
      description:
        "Clients: Haribo France, Lactel & Lactalis Group, Makolab France & Poland.",
      list: [
        "Strategic recommendations and digital communication strategy",
        "Project leadership and coordination of cross-functional stakeholders",
        "UX/UI and proof-of-concept (POC) design",
        "New business development and digital agency offer structuring",
      ],
      stack: [],
    },
    {
      tab: { role: "Solution Manager", meta: "Altran · 2016 – 2017" },
      title: "Solution Manager, Digital Expertise Center — Altran France",
      time: ["February 2016", "May 2017"],
      description:
        "Part of a digital \"task-force\", responsible for developing Altran's digital offering and promoting it to clients and prospects.<br><br>Digital strategy consulting for Altran's clients and prospects (SNCF, Auchan, Nissan, PSA, etc.):",
      list: [
        "RFP responses, technical proposals",
        "Offer structuring and strategic recommendations",
      ],
      stack: [],
    },
    {
      tab: { role: "Brand Digital Manager", meta: "Škoda · 2012 – 2016" },
      title: "Brand Digital Manager — Volkswagen Group France (Škoda brand)",
      time: ["October 2012", "February 2016"],
      description:
        "Owned the brand's digital strategy, its execution, and international coordination with the three parent companies.",
      list: [
        "Owned all digital brand assets: brand, business, and content websites, plus tools and platforms for the brand and its dealer network",
        "360° media plans and campaigns, ATL & BTL, official social media channels",
        "Measured and tracked performance (media campaigns, traffic, lead generation, e-awareness, and brand image)",
        "Oversaw digital and media agencies: creative, strategy, digital media plan, acquisition campaigns",
        "Drove innovation and emerging communication formats (3D printing, digital activation at the Tour de France) — 3 award-winning campaigns",
        "Led digital crisis management for the brand in 2015",
      ],
      stack: [],
    },
    {
      tab: { role: "eCRM Team Lead", meta: "Renault · 2012" },
      title: "eCRM Team Lead, MyRenault — Renault Digital",
      time: ["March 2012", "October 2012"],
      description:
        "Led a team of consultants handling the client's business analysis (AMOA) needs for its dedicated customer digital platform (MyRenault).",
      list: [
        "Managed the agency relationship in an AMOA capacity",
        "Wrote functional specifications; led technical and functional acceptance testing",
        "Factored in each market's specifics for integration into development",
        "Drove user experience improvements (design, usability, user journeys)",
        "Coordinated the consultant team with the client",
      ],
      stack: [],
    },
    {
      tab: { role: "Country Deployment PM", meta: "Renault · 2010 – 2012" },
      title:
        "Project Manager, Country Deployment & Coordination, Digital Factory — Renault Digital",
      time: ["May 2010", "March 2012"],
      description:
        "Responsible for deploying and running Renault's international web platform across emerging and high-potential markets. Coordinated and supported 30+ countries autonomously (Asia, Africa, Latin America).",
      list: [
        "Deployed and coordinated the client's global visual identity unification strategy",
        "Coordinated product launch initiatives (minisites)",
        "Managed the AMOA relationship with the agency and content providers",
        "Deployed a digital performance measurement tool (Nedstat-ComScore, Google Analytics)",
      ],
      stack: [],
    },
    {
      tab: { role: "CRM Project Assistant", meta: "Toyota · 2008 – 2009" },
      title: "CRM Project Assistant — Toyota France",
      time: ["January 2008", "September 2009"],
      description:
        "CRM, Customer Loyalty & After-Sales Services (ESSEC work-study program).",
      list: [
        "Databases: querying, profiling, enrichment strategies, data mining",
        "Co-built CRM, customer satisfaction, and loyalty strategies",
        "Managed the customer website and coordinated content (digital and print)",
        "Ran the dealer network: tools, performance tracking, local CRM strategies",
      ],
      stack: [],
    },
  ],
}
