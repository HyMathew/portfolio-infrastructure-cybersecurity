export type ProjectId = 'gaston' | 'cisco' | 'fitpick'

export type ProofType = 'infra' | 'reseau' | 'securite' | 'exploitation' | 'devsecops'

export type Proof = {
  id: string
  project: ProjectId
  type: ProofType
  title: string
  problem: string
  decision: string
  result: string
  recruiterSignal: string
}

export type FieldNote = {
  project: ProjectId
  marker: string
  title: string
  checked: string
  documented: string
  betterNext: string
}

export type DecisionPoint = {
  label: string
  text: string
}

export type VisualProof = {
  title: string
  kind: string
  status: 'publiable' | 'à anonymiser' | 'exclu'
  note: string
}

export type CaseStudy = {
  context: string
  objective: string
  role: string
  architecture: string
  perimeter: string[]
  technologies: string[]
  decisions: DecisionPoint[]
  security: string[]
  operations: string[]
  visualProofs: VisualProof[]
  deliverables: string[]
  result: string
  recruiterRead: string
  recruiterProofs: string[]
  demonstratedSkills: string[]
  honestLimit: string
}

export type Project = {
  id: ProjectId
  slug: string
  name: string
  shortName: string
  field: string
  headline: string
  summaryProof: string
  resultLabel: 'Livrable' | 'Résultat'
  resultText: string
  deliverable: string
  proofPoints: string[]
  stack: string[]
  accent: string
  caseStudy: CaseStudy
}

export type Experience = {
  company: string
  role: string
  context: string
  detail: string
  missions: string[]
  deliverables: string[]
}

export type SkillGroup = {
  title: string
  description: string
  items: string[]
}

export const siteUrl = 'https://mathieu-kuhnapfel-portfolio.pages.dev'

export const profile = {
  name: 'Mathieu Kuhnapfel',
  role: 'Recherche alternance cybersécurité / infrastructure',
  position: 'Alternance cybersécurité / infrastructure - septembre 2026',
  location: 'Metz, France',
  email: 'mathieukuhnapfel@gmail.com',
  linkedin: 'linkedin.com/in/mathieu-kuhnapfel',
  education: 'BUT Informatique - parcours DACS',
  targetDegree: 'Master Informatique - Sécurité informatique, cybersécurité et cybermenaces',
  targetSchool: 'Priorité Cnam Occitanie Montpellier',
  rhythm: '2 semaines formation / 5 semaines entreprise',
  duration: '24 mois',
  start: 'Septembre 2026',
}

export const proofTypeLabels: Record<ProofType, string> = {
  infra: 'Infrastructure',
  reseau: 'Réseau',
  securite: 'Sécurité',
  exploitation: 'Exploitation',
  devsecops: 'DevSecOps',
}

export const atlasSignals = [
  {
    arc: 'concevoir',
    project: 'Gaston',
    proof: 'SI complet',
    detail: 'architecture, run, continuité',
    href: '/projets/saveurs-gaston',
  },
  {
    arc: 'isoler',
    project: 'Cisco',
    proof: 'Isolation validée',
    detail: 'VLAN, ACL, audit réseau',
    href: '/projets/cisco-multivlan',
  },
  {
    arc: 'exploiter',
    project: 'FitPick',
    proof: 'Produit repris',
    detail: 'livraison, CI/CD, relais',
    href: '/projets/fitpick',
  },
] as const

export const proofs: Proof[] = [
  {
    id: 'gaston-si',
    project: 'gaston',
    type: 'infra',
    title: 'SI complet documenté',
    problem: 'Un système large devient vite illisible si les rôles, flux et dépendances ne sont pas posés.',
    decision: 'Structurer le dossier autour des zones, services, procédures et dépendances critiques.',
    result: 'Un corpus exploitable relie architecture, services internes et documentation.',
    recruiterSignal: 'Capacité à relier plusieurs briques infrastructure dans un dossier cohérent.',
  },
  {
    id: 'gaston-continuity',
    project: 'gaston',
    type: 'exploitation',
    title: 'Sauvegardes, supervision, PRA',
    problem: 'Une infrastructure sans reprise documentée reste fragile même si elle fonctionne.',
    decision: 'Traiter supervision, sauvegardes et reprise comme des livrables de premier niveau.',
    result: 'Le run devient visible : surveiller, restaurer, maintenir et expliquer les limites.',
    recruiterSignal: 'Réflexe MCO/MCS : maintenir, surveiller, restaurer, documenter.',
  },
  {
    id: 'gaston-security',
    project: 'gaston',
    type: 'securite',
    title: 'Segmentation, firewall, VPN',
    problem: 'Ouvrir des services sans séparation claire rend les flux difficiles à contrôler.',
    decision: 'Redessiner les zones et flux publics sans exposer les règles ou adresses sensibles.',
    result: 'Un discours sécurité lisible : zones séparées, accès distant et filtrage documenté.',
    recruiterSignal: 'Comprend le lien entre architecture, filtrage et exploitation sécurisée.',
  },
  {
    id: 'cisco-zones',
    project: 'cisco',
    type: 'reseau',
    title: 'Zones VLAN lisibles',
    problem: 'Une topologie ne suffit pas si les zones ne portent pas une intention claire.',
    decision: 'Séparer les usages en VLAN et documenter le routage inter-zones.',
    result: 'Administration, serveurs, clients et pentest deviennent des zones vérifiables.',
    recruiterSignal: 'Sait structurer une segmentation réseau explicable.',
  },
  {
    id: 'cisco-validation',
    project: 'cisco',
    type: 'securite',
    title: 'Isolation validée',
    problem: 'Une ACL non testée reste une intention, pas une preuve.',
    decision: 'Confronter la segmentation à des tests d’audit et synthétiser les résultats.',
    result: 'L’isolation est expliquée comme un résultat observé, pas seulement comme une configuration.',
    recruiterSignal: 'Ne se contente pas de configurer : vérifie et documente le résultat.',
  },
  {
    id: 'fitpick-product',
    project: 'fitpick',
    type: 'devsecops',
    title: 'Produit livré et repris',
    problem: 'Un projet applicatif peut rester une démonstration s’il n’est pas reprenable.',
    decision: 'Documenter le besoin, la livraison, la chaîne technique et le passage de relais.',
    result: 'Le produit est reconnu meilleure réalisation et repris par une association.',
    recruiterSignal: 'Prouve livraison, adoption et capacité à transmettre un produit.',
  },
  {
    id: 'fitpick-chain',
    project: 'fitpick',
    type: 'devsecops',
    title: 'Chaîne applicative industrialisée',
    problem: 'Une application moderne doit être comprise de l’API au déploiement.',
    decision: 'Relier API REST, JWT, Docker et GitHub Actions dans une chaîne lisible.',
    result: 'La preuve DevSecOps reste concrète : développer, livrer, documenter.',
    recruiterSignal: 'Comprend les contraintes applicatives utiles à un profil DevSecOps junior.',
  },
]

export const fieldNotes: FieldNote[] = [
  {
    project: 'gaston',
    marker: 'RUN-01',
    title: 'La documentation n’est pas une annexe',
    checked: 'Que chaque brique critique ait une raison d’être, une dépendance et un mode de reprise.',
    documented: 'Procédures d’exploitation, sauvegardes, supervision, incidents, sécurité et continuité.',
    betterNext: 'Réduire encore le nombre de captures et produire des schémas publics redessinés dès le départ.',
  },
  {
    project: 'cisco',
    marker: 'NET-02',
    title: 'Une segmentation doit se prouver',
    checked: 'Que les zones soient distinctes, que les flux attendus soient lisibles et que les tests confirment l’isolation.',
    documented: 'VLAN, trunks, ACL, routage, durcissement et validation par audit.',
    betterNext: 'Transformer les résultats de scans en matrice de validation plus lisible pour un lecteur non technique.',
  },
  {
    project: 'fitpick',
    marker: 'APP-03',
    title: 'Un produit repris vaut mieux qu’une démo',
    checked: 'Que le besoin, l’API, l’interface, la livraison et le passage de relais restent compréhensibles.',
    documented: 'Cahier des charges, UML/ERD, Kanban, Docker, GitHub Actions, API REST et JWT.',
    betterNext: 'Mettre davantage en avant les décisions de qualité et de sécurité applicative.',
  },
]

export const projects: Project[] = [
  {
    id: 'gaston',
    slug: 'saveurs-gaston',
    name: 'Les Saveurs de Gaston',
    shortName: 'Gaston',
    field: 'Architecture SI / exploitation / continuité',
    headline: 'Un système d’information complet pensé comme un dossier d’exploitation.',
    summaryProof:
      'Un socle virtualisé, segmenté et documenté : Proxmox HA, VLAN, pfSense, VPN, Active Directory, GLPI, supervision, sauvegardes et continuité.',
    resultLabel: 'Livrable',
    resultText: 'SI complet documenté, résilient et exploitable.',
    deliverable: 'Architecture, runbooks, sécurité, sauvegardes, supervision et procédures de reprise.',
    proofPoints: ['Proxmox HA', 'VLAN Cisco', 'pfSense', 'VPN', 'Active Directory', 'PRA/PCA'],
    stack: ['Proxmox HA', 'pfSense', 'OpenVPN', 'Active Directory', 'GLPI', 'Ansible', 'Terraform'],
    accent: '#22d3ee',
    caseStudy: {
      context:
        'Projet de système d’information complet pour une organisation fictive, avec un corpus de livrables beaucoup plus proche d’un dossier d’exploitation que d’une simple démonstration technique.',
      objective:
        'Concevoir un socle cohérent, exploitable par une équipe IT, avec séparation réseau, services internes, supervision, sauvegardes et continuité.',
      role:
        'Conception de l’architecture, choix techniques, structuration réseau, documentation, automatisation, analyse des risques et validation des scénarios d’exploitation.',
      architecture:
        'Socle Proxmox, zones VLAN, firewall pfSense, VPN, annuaire, services internes, supervision, sauvegardes et architecture web trois tiers.',
      perimeter: [
        'Virtualisation Proxmox et organisation des services.',
        'VLAN, firewall, VPN et flux contrôlés.',
        'Active Directory, DNS, GLPI et services internes.',
        'Supervision, sauvegardes, reprise et documentation.',
      ],
      technologies: ['Proxmox HA', 'pfSense', 'OpenVPN', 'Active Directory', 'GLPI', 'Ansible', 'Terraform'],
      decisions: [
        {
          label: 'Segmenter avant d’ouvrir',
          text: 'Les services réseau sont pensés par zones pour rendre les flux lisibles et limiter les ouvertures inutiles.',
        },
        {
          label: 'Documenter le run',
          text: 'Les procédures d’exploitation et de reprise sont traitées comme des livrables, pas comme une annexe.',
        },
        {
          label: 'Sauvegarder avec restauration en tête',
          text: 'La sauvegarde est liée à la vérification, à la restauration et à la continuité de service.',
        },
      ],
      security: [
        'Segmentation VLAN et filtrage inter-zones.',
        'VPN et accès distants maîtrisés.',
        'Analyse des risques et documentation de sécurité.',
        'Aucune règle brute ou donnée sensible publiée.',
      ],
      operations: [
        'Runbooks d’exploitation et procédures de maintenance.',
        'Supervision des hôtes et services clés.',
        'Sauvegardes documentées et logique de restauration.',
        'Gestion d’incidents, continuité et éléments PRA/PCA.',
      ],
      visualProofs: [
        {
          title: 'Schéma réseau pfSense / VPN',
          kind: 'Architecture redessinée',
          status: 'à anonymiser',
          note: 'Utile uniquement en version redessinée sans adresse ni règle exploitable.',
        },
        {
          title: 'Proxmox Backup Server',
          kind: 'Capture exploitable',
          status: 'publiable',
          note: 'Support pertinent pour parler sauvegarde, intégrité et reprise.',
        },
        {
          title: 'Supervision / annuaire',
          kind: 'Extrait cadré',
          status: 'à anonymiser',
          note: 'À utiliser seulement après retrait des identifiants, noms internes et adresses.',
        },
      ],
      deliverables: [
        'Schéma d’architecture et plan d’adressage anonymisé.',
        'Runbook d’exploitation et documentation des services.',
        'Matrice de flux, procédures de sauvegarde et continuité.',
        'Synthèse d’audit, analyse des risques et procédures de reprise.',
      ],
      result:
        'Un SI complet, crédible pour un contexte PME, pensé pour l’exploitation et la sécurité plutôt que comme simple maquette technique.',
      recruiterRead:
        'Pour un recruteur infrastructure ou cybersécurité, ce projet montre la capacité à raisonner système complet : architecture, réseau, sécurité, exploitation, documentation et continuité.',
      recruiterProofs: [
        'Relier virtualisation, réseau, firewall, annuaire, supervision et sauvegardes.',
        'Produire des livrables d’exploitation utilisables par une équipe IT.',
        'Penser sécurité opérationnelle : segmentation, flux, risques, reprise et maintien en conditions.',
      ],
      demonstratedSkills: [
        'Architecture infrastructure',
        'Segmentation réseau',
        'Firewall et VPN',
        'Administration Windows/AD',
        'Supervision',
        'Sauvegardes et continuité',
      ],
      honestLimit:
        'Le contexte reste pédagogique : les choix sont argumentés et testés en environnement projet, pas soumis aux contraintes d’une production réelle continue.',
    },
  },
  {
    id: 'cisco',
    slug: 'cisco-multivlan',
    name: 'Infrastructure Cisco MultiVLAN sous Proxmox',
    shortName: 'Cisco MultiVLAN',
    field: 'Réseaux / segmentation / durcissement',
    headline: 'Une segmentation réseau construite, filtrée puis validée par tests.',
    summaryProof:
      'Un cas réseau précis : VLAN, ACL, routage inter-zones, durcissement et validation de l’isolation par audit.',
    resultLabel: 'Résultat',
    resultText: 'Isolation réseau validée par audit.',
    deliverable: 'Plan VLAN, règles ACL, routage inter-zones, durcissement et matrice de validation.',
    proofPoints: ['VLAN Admin', 'VLAN Serveurs', 'VLAN Clients', 'VLAN Pentest', 'ACL', 'Nmap/Nikto'],
    stack: ['Cisco ISR', 'Catalyst', '802.1Q', 'ACL', 'Routage', 'Nmap', 'Nikto'],
    accent: '#7dd3fc',
    caseStudy: {
      context:
        'Déploiement, sécurisation et audit d’une infrastructure virtualisée en environnement Cisco, avec séparation des zones et validation technique.',
      objective:
        'Séparer les usages, contrôler les flux inter-zones, durcir les accès et vérifier que l’isolation réseau tient face aux tests.',
      role:
        'Conception VLAN, configuration des trunks 802.1Q, routage, ACL, durcissement et validation par outils d’audit.',
      architecture:
        'Zones Administration, Serveurs, Clients et Pentest reliées par équipements Cisco, routage contrôlé et règles ACL.',
      perimeter: [
        'VLAN Administration, Serveurs, Clients et Pentest.',
        'Cisco ISR/Catalyst et trunks 802.1Q.',
        'Routage inter-zones contrôlé.',
        'Règles ACL, durcissement et limitation des flux implicites.',
      ],
      technologies: ['Cisco ISR', 'Cisco Catalyst', '802.1Q', 'ACL', 'Routage', 'Nmap', 'Nikto'],
      decisions: [
        {
          label: 'Créer des zones lisibles',
          text: 'Les VLAN séparent les usages pour rendre les flux explicites et vérifiables.',
        },
        {
          label: 'Filtrer par défaut',
          text: 'Les ACL réduisent les communications aux besoins attendus plutôt que d’ouvrir largement.',
        },
        {
          label: 'Tester depuis une zone dédiée',
          text: 'La zone Pentest sert à comparer ce qui est prévu avec ce qui est observable.',
        },
      ],
      security: [
        'ACL pour contrôler les flux inter-zones.',
        'Durcissement des équipements réseau.',
        'Validation par scans et tests ciblés.',
        'Séparation claire entre administration, clients, serveurs et pentest.',
      ],
      operations: [
        'Plan VLAN exploitable.',
        'Matrice de flux et règles documentées.',
        'Journal de validation des tests.',
        'Lecture claire des écarts entre attendu et observé.',
      ],
      visualProofs: [
        {
          title: 'Topologie Cisco',
          kind: 'Schéma public',
          status: 'publiable',
          note: 'Utile comme visuel de cadrage sans détail exploitable.',
        },
        {
          title: 'Matrice VLAN / zones',
          kind: 'Schéma redessiné',
          status: 'publiable',
          note: 'À privilégier pour éviter toute adresse ou détail sensible.',
        },
        {
          title: 'Trace d’audit',
          kind: 'Extrait de validation',
          status: 'à anonymiser',
          note: 'Ne publier que sous forme synthétique sans adresse, port détaillé ou résultat exploitable.',
        },
      ],
      deliverables: [
        'Plan VLAN et plan d’adressage anonymisé.',
        'Matrice ACL et flux autorisés.',
        'Journal de tests Nmap/Nikto.',
        'Synthèse de validation de l’isolation.',
      ],
      result:
        'Une segmentation compréhensible, contrôlée et validée par audit, avec une logique de défense en profondeur adaptée à un profil infrastructure.',
      recruiterRead:
        'Ce projet prouve une compétence réseau directement utile en entreprise : découper, filtrer, router, tester et expliquer.',
      recruiterProofs: [
        'Segmentation en zones métiers et techniques clairement nommées.',
        'Contrôle des flux par ACL et routage inter-zones.',
        'Validation par scans et tests depuis une zone dédiée.',
      ],
      demonstratedSkills: ['Réseaux Cisco', 'Segmentation VLAN', 'ACL et routage', 'Durcissement', 'Audit technique'],
      honestLimit:
        'Le périmètre se concentre sur la segmentation et les flux réseau; il ne prétend pas couvrir un audit applicatif complet.',
    },
  },
  {
    id: 'fitpick',
    slug: 'fitpick',
    name: 'FitPick',
    shortName: 'FitPick',
    field: 'Produit / livraison / DevSecOps',
    headline: 'Une application livrée, reconnue et reprise au-delà du cadre scolaire.',
    summaryProof:
      'Un produit livré avec API, authentification, Docker, CI/CD et preuve d’adoption hors cadre purement scolaire.',
    resultLabel: 'Résultat',
    resultText: 'Application livrée, reconnue et reprise.',
    deliverable: 'Produit web complet avec API REST, authentification JWT, Docker et pipeline CI/CD.',
    proofPoints: ['Meilleure réalisation', 'Association', 'Spring Boot', 'React', 'Docker', 'CI/CD'],
    stack: ['Spring Boot', 'React', 'MySQL', 'Docker', 'GitHub Actions', 'REST', 'JWT', 'Kanban'],
    accent: '#f59e0b',
    caseStudy: {
      context:
        'Projet applicatif mené en équipe avec objectif de livraison fonctionnelle, suivi agile et adoption au-delà du rendu universitaire.',
      objective:
        'Développer une application web robuste, documentée et déployable, avec API REST, authentification et pipeline de livraison.',
      role:
        'Contribution à la conception, au développement, à la structuration API, à la containerisation, au suivi de livraison et à l’industrialisation CI/CD.',
      architecture:
        'Frontend React, backend Spring Boot, base MySQL, API REST, authentification JWT, Docker et pipeline GitHub Actions.',
      perimeter: [
        'Frontend React.',
        'Backend Spring Boot.',
        'Base MySQL.',
        'API REST et authentification JWT.',
        'Docker, GitHub Actions et suivi Agile/Kanban.',
      ],
      technologies: ['Spring Boot', 'React', 'MySQL', 'Docker', 'GitHub Actions', 'API REST', 'JWT', 'UML/ERD'],
      decisions: [
        {
          label: 'Rendre le produit reprenable',
          text: 'Le projet est structuré pour être compris et repris par d’autres, pas seulement présenté en soutenance.',
        },
        {
          label: 'Industrialiser tôt',
          text: 'Docker et GitHub Actions soutiennent une logique de livraison reproductible.',
        },
        {
          label: 'Sécuriser l’usage',
          text: 'L’authentification JWT et le découpage API rendent la chaîne applicative plus maîtrisable.',
        },
      ],
      security: [
        'Authentification JWT.',
        'Découpage API REST.',
        'Chaîne de livraison contrôlée.',
        'Documentation pour reprise et maintenance.',
      ],
      operations: [
        'Docker pour environnement reproductible.',
        'GitHub Actions pour automatiser les contrôles de livraison.',
        'Cadrage, suivi Kanban et livrables de conception.',
        'Passage de relais possible grâce à la documentation.',
      ],
      visualProofs: [
        {
          title: 'Présentation FitPick',
          kind: 'Synthèse produit',
          status: 'publiable',
          note: 'Bon support pour montrer produit, contexte et pitch.',
        },
        {
          title: 'Cahier des charges',
          kind: 'Extrait public',
          status: 'publiable',
          note: 'Utile pour prouver le besoin, les objectifs et la démarche.',
        },
        {
          title: 'Pipeline applicatif',
          kind: 'Schéma redessiné',
          status: 'publiable',
          note: 'À privilégier pour rester lisible et éviter l’effet capture brute.',
        },
      ],
      deliverables: [
        'Application web complète.',
        'API REST documentée.',
        'Authentification JWT.',
        'Pipeline CI/CD et artefacts de conception.',
      ],
      result:
        'Projet reconnu meilleure réalisation de l’année et repris par une association, ce qui apporte une preuve d’usage au-delà de la note académique.',
      recruiterRead:
        'FitPick complète le profil infrastructure : il montre la capacité à livrer un produit, comprendre une chaîne applicative moderne et dialoguer avec des sujets DevSecOps.',
      recruiterProofs: [
        'Projet distingué meilleure réalisation de l’année.',
        'Reprise par une association, donc preuve d’intérêt hors notation scolaire.',
        'Chaîne de livraison incluant Docker, GitHub Actions, API REST et JWT.',
      ],
      demonstratedSkills: ['Développement full-stack', 'API REST', 'CI/CD', 'Containerisation', 'Modélisation'],
      honestLimit:
        'FitPick n’est pas le projet le plus orienté infrastructure, mais il prouve la capacité à livrer proprement un produit technique complet.',
    },
  },
]

export const experiences: Experience[] = [
  {
    company: 'AltCorp S.A. Luxembourg',
    role: 'Stagiaire ingénieur systèmes, réseaux & cybersécurité',
    context:
      'Expérience terrain principale : infrastructure, migration, exploitation, sécurité réseau, supervision et continuité de service.',
    detail:
      'Audit infrastructure, Hyper-V, Windows Server, Active Directory, DNS, GPO, migration firewall, VLAN, NAT, VPN, supervision, logs, procédures et PRA/PCA.',
    missions: [
      'Auditer l’existant et identifier les points de vigilance systèmes, réseau et sécurité.',
      'Contribuer aux sujets Hyper-V, Windows Server, AD/DNS/GPO et migration firewall.',
      'Travailler sur firewall, VLAN, NAT, VPN et logique de segmentation.',
      'Structurer la documentation, les procédures et les éléments PRA/PCA.',
    ],
    deliverables: [
      'Constats d’audit et recommandations infrastructure.',
      'Procédures techniques orientées exploitation.',
      'Documentation réseau, firewall, VPN et continuité.',
      'Traces utiles pour MCO/MCS, supervision et reprise.',
    ],
  },
  {
    company: 'INGEDUS Metz',
    role: 'Stagiaire technicien réseaux & systèmes',
    context:
      'Expérience de proximité : support terrain, diagnostic Windows/réseau, interventions clients et documentation d’actions.',
    detail:
      'Intégration de postes, maintenance réseau, diagnostic Windows/connectivité, interventions terrain, relation client et documentation.',
    missions: [
      'Préparer et intégrer des postes dans un contexte utilisateur réel.',
      'Diagnostiquer des incidents Windows, réseau et connectivité avec méthode.',
      'Intervenir chez les clients en gardant une logique de traçabilité et de service.',
      'Formaliser les actions pour rendre le support plus exploitable après intervention.',
    ],
    deliverables: [
      'Postes préparés et opérationnels.',
      'Diagnostics et actions correctives documentées.',
      'Notes d’intervention compréhensibles par l’équipe.',
      'Première base terrain en support, infogérance et relation utilisateur.',
    ],
  },
]

export const operationalCapabilities = [
  ['MCO / MCS', 'Comprendre l’existant, documenter les actions, suivre les services et garder une trace exploitable.'],
  ['Documentation', 'Produire procédures, runbooks, matrices de flux, notes de reprise et synthèses lisibles.'],
  ['Supervision', 'Mettre en visibilité les services, les hôtes, les alertes et les points de contrôle importants.'],
  ['Sauvegardes', 'Penser restauration, vérification, intégrité et continuité dès la conception.'],
  ['PRA / PCA', 'Prévoir les scénarios de reprise, les dépendances critiques et les limites du dispositif.'],
  ['Firewall / VPN', 'Contrôler les flux, isoler les zones et sécuriser les accès distants.'],
  ['AD / DNS / GPO', 'Administrer l’annuaire, les services internes et les politiques avec une logique d’exploitation.'],
  ['Automatisation', 'Rendre certains déploiements et contrôles reproductibles avec scripts, IaC ou pipelines.'],
] as const

export const skillGroups: SkillGroup[] = [
  {
    title: 'Systèmes',
    description: 'Administration, services internes et exploitation Windows/Linux.',
    items: ['Windows Server', 'Active Directory', 'DNS', 'GPO', 'Hyper-V', 'Debian', 'Ubuntu'],
  },
  {
    title: 'Réseaux',
    description: 'Segmentation, routage, firewall et connectivité sécurisée.',
    items: ['VLAN', 'Cisco ISR/Catalyst', '802.1Q', 'Routage', 'ACL', 'pfSense', 'Firewall', 'VPN'],
  },
  {
    title: 'Sécurité opérationnelle',
    description: 'Audit, durcissement, supervision, logs et continuité.',
    items: ['Nmap', 'Nikto', 'OpenVAS', 'Checkmk', 'GLPI', 'Logs', 'Sauvegardes', 'PRA/PCA'],
  },
  {
    title: 'Cloud / virtualisation',
    description: 'Socles virtualisés et environnements hybrides à exploiter proprement.',
    items: ['Proxmox HA', 'VMware ESXi', 'Hyper-V', 'Docker', 'Infrastructure as Code'],
  },
  {
    title: 'Automatisation',
    description: 'Industrialisation des déploiements, scripts et procédures reproductibles.',
    items: ['PowerShell', 'Bash', 'Ansible', 'Terraform', 'GitHub Actions', 'Runbooks'],
  },
  {
    title: 'DevSecOps',
    description: 'Compréhension de la chaîne applicative, de la CI/CD et des contrôles sécurité.',
    items: ['CI/CD', 'API REST', 'JWT', 'Docker', 'GitHub Actions', 'UML/ERD', 'Kanban'],
  },
]

export const alternanceFrame = [
  ['Démarrage', 'Septembre 2026', 'Recherche active pour une alternance cybersécurité / infrastructure.'],
  ['Durée', '24 mois', 'Cadre long, adapté à des sujets de fond et une montée en responsabilité.'],
  ['Rythme', '2 sem. / 5 sem.', 'Deux semaines en formation, cinq semaines en entreprise.'],
  ['Formation visée', 'Master cybersécurité', profile.targetDegree],
  ['Priorité', 'Cnam Montpellier', 'Cnam Occitanie Montpellier en priorité, ouvert aux opportunités cohérentes.'],
  ['Missions ciblées', 'Infra / cyber ops', 'MCO/MCS, réseau, firewall, supervision, durcissement et DevSecOps.'],
] as const

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}
