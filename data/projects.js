export const projectsData = [
  {
    id: "supervision-zabbix-netbox",
    title: "Refonte de la Supervision & Automatisation (Zabbix / NetBox)",
    category: "Supervision & Automatisation",
    isoDate: "2027-01-05",
    displayDate: "05/01/2027",
    featured: true,
    image: "./assets/zabbix.png",
    imageAlt: "Logo Zabbix",
    description: "Pilotage de la migration complète de PRTG vers Zabbix 8 avec synchronisation dynamique de l'inventaire.",
    link: "./project.html?id=supervision-zabbix-netbox",
    linkLabel: "Voir le projet",

    // Champs optionnels pour la page project.html :
    organization: "Hochland France",
    role: "Alternant SysAdmin",
    duration: "En cours",
    lead: "Texte d'introduction plus développé affiché en haut de la page projet (sinon description est utilisé).",

    documents: [
      {
        label: "Télécharger le rapport (PDF)",
        url: "./assets/docs/rapport-stage.pdf",
        meta: "PDF • Rapport technique"
      }
    ],

    externalLinks: [
      { label: "Dépôt GitHub", url: "https://github.com/..." }
    ],

    sections: [
      {
        title: "Pourquoi quitter PRTG ?",
        paragraphs: [
          "Premier paragraphe qui raconte vraiment le contexte terrain, les limites rencontrées au quotidien, etc.",
          "Deuxième paragraphe sur le choix de Zabbix 8 couplé à NetBox comme Source of Truth."
        ],
        callout: "Objectif clé : zéro saisie manuelle en double entre l'inventaire réseau et la supervision."
      },
      {
        title: "Architecture et synchronisation Python",
        paragraphs: [
          "Explication détaillée de la logique de synchronisation entre NetBox et Zabbix."
        ],
        list: [
          "Synchronisation automatique des switches Aruba AOS-CX, hôtes ESXi et onduleurs.",
          "Collecte matérielle HPE iLO 6 via API Redfish.",
          "Alerting segmenté par criticité."
        ],
        image: "./assets/schema-zabbix.png",
        caption: "Schéma global de synchronisation NetBox → Zabbix 8"
      }
    ],

    gallery: [
      {
        src: "./assets/zabbix.png",
        alt: "Dashboard Zabbix",
        caption: "Vue globale de l'infrastructure supervisée"
      }
    ],

    tags: ["Zabbix 8", "NetBox", "Python", "SNMPv3", "API REST", "HPE iLO 6", "VMware ESXi"]
  },
  {
    id: "lab-infra-securite",
    title: "Conception d'un Laboratoire d'Infrastructure & Sécurité",
    category: "Infrastructure & Réseau",
    isoDate: "2026-07-15",
    displayDate: "15/07/2026",
    featured: true,
    image: "./assets/hochland.jpg",
    imageAlt: "Logo Hochland",
    description: "Déploiement de A à Z d'un environnement de test isolé : réseau collapsed-core Aruba...",
    link: "./project.html?id=lab-infra-securite",
    linkLabel: "Détails sur demande",
    context: "Mise en place d'une maquette représentative du réseau de production pour valider les mises à jour de firmware, la segmentation réseau et les scénarios de PRA sans risque pour la production.",
    objectives: [
      "Concevoir une topologie réseau collapsed-core sous Aruba AOS-CX.",
      "Isoler les flux d'administration, de production et de test par VLAN et ACL.",
      "Tester les procédures de bascule et de haute disponibilité."
    ],
    details: [
      "Configuration des switches Aruba AOS-CX (VLANs, agrégation LACP, Spanning Tree, routage inter-VLAN).",
      "Déploiement d'hôtes ESXi de test et intégration vCenter.",
      "Rédaction de la documentation d'architecture et des procédures d'exploitation."
    ],
    tags: ["Aruba AOS-CX", "VLAN / Routing", "VMware ESXi", "Sécurité Réseau"]
  },
  {
    id: "migration-clients-legers-leafos",
    title: "Benchmark & Migration du Parc Clients Légers vers LeafOS",
    category: "Poste de Travail & Industrie",
    isoDate: "2026-08-28",
    displayDate: "28/08/2026",
    featured: true,
    image: "./assets/leafos.png",
    imageAlt: "Logo LeafOS",
    description: "Pilotage technique de l'évaluation comparative (10ZiG vs LeafOS) en vue du remplacement de...",
    link: "./project.html?id=migration-clients-legers-leafos",
    linkLabel: "Détails sur demande",
    context: "Modernisation du parc de terminaux légers en environnement industriel et bureautique afin d'améliorer la stabilité des sessions distantes et centraliser l'administration.",
    objectives: [
      "Comparer objectivement les solutions 10ZiG et NComputing LeafOS (performances, sécurité, coût de licence, administration).",
      "Réutiliser et convertir du matériel existant de manière transparente.",
      "Standardiser les profils de connexion RDS."
    ],
    details: [
      "Réalisation d'un benchmark multicritère et validation terrain avec les équipes en production.",
      "Déploiement de la console d'administration centralisée PMC Endpoint Manager.",
      "Planification et exécution de la migration progressive par atelier."
    ],
    tags: ["LeafOS", "10ZiG", "PMC Endpoint Manager", "RDS", "Industrie"]
  },
  {
    id: "deploiement-zero-touch-pxe",
    title: "Industrialisation du Déploiement Postes (Zero-Touch PXE)",
    category: "Systèmes & Déploiement",
    isoDate: "2026-06-10",
    displayDate: "10/06/2026",
    featured: true,
    image: "./assets/windows-server.jpg",
    imageAlt: "Logo Windows Server 2022",
    description: "Mise en place des services d'infrastructure Windows Server (Active Directory, DNS, DHCP) et...",
    link: "./project.html?id=deploiement-zero-touch-pxe",
    linkLabel: "Détails sur demande",
    context: "Automatisation complète du cycle de préparation des postes de travail pour réduire le temps de masterisation et garantir un socle système homogène.",
    objectives: [
      "Mettre en place un démarrage réseau PXE fonctionnel en UEFI.",
      "Automatiser l'installation de l'OS, la jonction au domaine Active Directory et le déploiement applicatif.",
      "Éliminer les saisies manuelles des techniciens (Zero-Touch)."
    ],
    details: [
      "Configuration des rôles Windows Server 2022 (AD DS, DNS, DHCP avec options PXE/UEFI, MDT/WDS).",
      "Création des séquences de tâches, intégration des pilotes matériels et configuration des fichiers de réponses (CustomSettings.ini / Bootstrap.ini).",
      "Application automatique des GPO dès l'intégration dans l'OU cible."
    ],
    tags: ["Windows Server 2022", "PXE", "MDT / WDS", "Active Directory", "DHCP / DNS", "PowerShell"]
  },
  {
    id: "generateur-cours-word",
    title: "Générateur de Documents Word pour la Prise de Notes de Cours",
    category: "Développement Web",
    isoDate: "2026-11-10",
    displayDate: "10/11/2026",
    featured: false,
    image: "./assets/microsoft-word.svg",
    imageAlt: "Aperçu du générateur de cours",
    description: "Outil web qui transforme un cours collé en texte brut en document Word (.docx) mis en forme automatiquement...",
    link: "./project.html?id=generateur-cours-word",
    linkLabel: "Détails sur demande",
    context: "Gain de temps sur la mise en forme de mes notes de cours : transformer un texte brut en document structuré et homogène, sans retravailler manuellement chaque titre dans Word.",
    objectives: [
      "Détecter automatiquement la hiérarchie du cours (thèmes, chapitres, sections, sous-sections, points de détail) à partir de la numérotation.",
      "Reconnaître et mettre en forme distinctement les citations, articles de loi et jurisprudence.",
      "Offrir un rendu personnalisable (palette, police, styles par niveau) avec un aperçu en direct."
    ],
    details: [
      "Développement de l'interface de saisie : palettes de couleurs, choix de la police, en-tête (titre, sous-titre, modalités) et légende optionnelle.",
      "Création d'un moteur d'analyse du texte avec détection automatique des niveaux et des citations.",
      "Réglage individuel de la taille, de la couleur, du gras et de l'italique pour chaque niveau.",
      "Génération et téléchargement du fichier .docx directement depuis le navigateur."
    ],
    tags: ["JavaScript", "HTML / CSS", "Génération .docx", "Analyse de texte", "UX / UI"]
  }
];