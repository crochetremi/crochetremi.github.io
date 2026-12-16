export const projectsData = [
  {
    id: "id-projet-1",
    title: "Supervision par Zabbix",
    category: "Supervision",
    isoDate: "2027-01-05",
    displayDate: "05/01/2027",
    featured: true,
    image: "./assets/zabbix.png",
    imageAlt: "Logo Zabbix",
    description: "Migration de PRTG vers Zabbix",
    link: "./project.html?id=id-projet-1",
    linkLabel: "Voir le projet",

    organization: "Hochland France",
    role: "Alternant Administrateur Systèmes et Réseaux",
    duration: "En cours",
    lead: "Dans le cadre de mon alternance, je pilote en tant que chef de projet la migration de la supervision PRTG vers une architecture centralisée sous Zabbix, couplée au référentiel NetBox.",

    documents: [],

    sections: [
      {
        title: "Contexte et enjeux",
        paragraphs: `
          Pour remplacer l'outil PRTG dont l'arrêt définitif est fixé au 5 janvier 2027, le service informatique a engagé la refonte complète de sa supervision autour de Zabbix. L'objectif est de disposer d'une plateforme centralisée et fiable pour suivre la disponibilité (uptime), les performances (CPU, RAM, disque, bande passante) et l'état des composants critiques de l'infrastructure.

          Consacrant environ 80 % de mon temps en entreprise à cette mission, j'assure le pilotage du projet de bout en bout : organisation des réunions d'avancement, choix d'architecture, déploiement technique et préparation de la bascule en production.
        `
      },
      {
        title: "Architecture et synchronisation NetBox",
        paragraphs: `
          Plutôt que de déclarer manuellement chaque équipement dans l'outil de supervision, l'architecture s'appuie sur le couplage entre NetBox et Zabbix via le plugin nbxsync. Cette intégration permet de superviser l'ensemble du parc (switches, serveurs physiques, machines virtuelles, caméras et centrales d'accès IoT) à partir d'une base unique et maintenue à jour.

          La chaîne de supervision intègre également Opsgenie afin d'assurer l'escalade des incidents critiques vers l'astreinte en cas d'atteinte au maintien en conditions opérationnelles (MCO).
        `,
        callout: {
          title: "Source de vérité unique",
          text: "NetBox fait office de référentiel central de l'infrastructure : tout équipement documenté y est automatiquement pris en charge par Zabbix via nbxsync, limitant ainsi la double saisie, les oublis et les écarts entre l'inventaire et la supervision réelle."
        }
      },
      {
        title: "Démarche de déploiement",
        paragraphs: "Le projet est mené de manière itérative en quatre étapes clés pour sécuriser l'arrêt de PRTG :",
        steps: [
          {
            title: "Structuration des données et cadrage",
            text: "Définition des conventions de nommage, des groupes et des étiquettes dans NetBox, ainsi que de la logique des alertes et des niveaux de gravité lors de points réguliers avec mon maître d'apprentissage."
          },
          {
            title: "Synchronisation et intégration par familles",
            text: "Mise en place du connecteur nbxsync et déploiement progressif de la supervision par grandes familles d'équipements (réseau, serveurs physiques, virtualisation et parc IoT)."
          },
          {
            title: "Configuration des alertes et liaison Opsgenie",
            text: "Paramétrage des seuils et déclencheurs pour limiter les faux positifs, définition des règles d'escalade et interconnexion avec Opsgenie pour notifier l'astreinte sur les alertes critiques."
          },
          {
            title: "Dashboards, documentation et bascule",
            text: "Conception des tableaux de bord pour les écrans dédiés du service, rédaction de la documentation technique, formation de l'équipe et bascule finale prévue le 5 janvier 2027."
          }
        ]
      },
      {
        title: "Avancement et perspectives",
        paragraphs: `
          Le socle d'inventaire synchronisé et la collecte des métriques principales sont en place sur les différentes familles d'équipements, avec une amélioration continue des modèles et des seuils au fil des retours de l'équipe.

          À l'approche du go live du 5 janvier 2027, les efforts se concentrent sur l'affinage des déclencheurs d'alerte, la finalisation de l'escalade Opsgenie et la mise en service des dashboards d'exploitation afin de garantir une transition transparente à l'extinction de PRTG.
        `
      }
    ],

    tags: ["Zabbix", "NetBox", "nbxsync", "PRTG", "Opsgenie", "Supervision", "MCO"]
  },
  {
    id: "id-projet-2",
    title: "Essais de solutions de clients légers",
    category: "Infrastructure",
    isoDate: "2026-08-28",
    displayDate: "28/08/2026",
    featured: true,
    image: "./assets/leafos.png",
    imageAlt: "Logo LeafOS",
    description: "Pilotage de la décision de solution de clients légers",
    link: "./project.html?id=id-projet-2",
    linkLabel: "Détails sur demande",

    organization: "Hochland France",
    role: "Technicien Informatique",
    duration: "Terminée",
    lead: "Pendant la période estivale, j'ai été chargé de mener l'évaluation des différentes solutions de clients légers, à déployer sur les terminaux de production de l'usine.",

    documents: [],

    sections: [
      {
        title: "Contexte et besoin",
        paragraphs: `
          En production, le parc de terminaux légers de l'usine reposait jusqu'ici sur Stratodesk. Afin de préparer le renouvellement et la modernisation de ces postes industriels, le service informatique souhaitait évaluer les alternatives du marché pour disposer d'une solution plus pérenne, simple à administrer et adaptée aux contraintes de l'atelier.

          Ma mission a consisté à piloter cette phase d'essais de bout en bout afin d'apporter une recommandation technique objective pour la décision finale.
        `
      },
      {
        title: "Solutions évaluées",
        paragraphs: `
          Pour comparer efficacement les approches disponibles face à l'existant Stratodesk, trois solutions concurrentes ont été installées et testées dans des conditions proches de la production : 10ZiG, ZeeTim et NComputing LeafOS.

          L'évaluation a porté sur des critères concrets d'exploitation : compatibilité avec le matériel existant, stabilité des sessions distantes, facilité de prise en main de la console d'administration centralisée et rapport fonctionnalités/coût.
        `,
        callout: {
          title: "Choix retenu",
          text: "À l'issue du comparatif entre 10ZiG, ZeeTim et LeafOS pour remplacer Stratodesk, c'est LeafOS (NComputing) qui a été retenu comme solution cible pour le parc de l'usine."
        }
      },
      {
        title: "Démarche d'évaluation",
        paragraphs: "Les essais ont été structurés en quatre étapes pour garantir une comparaison équitable entre les solutions :",
        steps: [
          {
            title: "Cadrage des critères de sélection",
            text: "Définition des exigences techniques et opérationnelles à partir des retours d'usage de Stratodesk en atelier (stabilité, démarrage, gestion des périphériques et administration)."
          },
          {
            title: "Déploiement des environnements de test",
            text: "Installation et configuration successive de 10ZiG, ZeeTim et LeafOS sur des postes de test, avec mise en place de leurs consoles de gestion respectives."
          },
          {
            title: "Tests fonctionnels et comparaison",
            text: "Vérification de la reconversion du matériel existant, de la qualité des sessions distantes, de la facilité de déploiement des profils et de la maintenance au quotidien."
          },
          {
            title: "Restitution et validation du choix",
            text: "Synthèse des points forts et limites de chaque solution auprès de l'équipe informatique, aboutissant à la validation de LeafOS."
          }
        ]
      },
      {
        title: "Bilan",
        paragraphs: `
          Cette étude comparative a permis d'éclairer la sortie de Stratodesk sur des éléments vérifiés en conditions réelles plutôt que sur de simples fiches techniques.

          La sélection de LeafOS pose désormais une base claire pour engager la migration progressive des terminaux légers de production et centraliser leur administration.
        `
      }
    ],

    tags: ["LeafOS", "Stratodesk", "10ZiG", "ZeeTim", "Clients légers", "Benchmark"]
  },
  {
    id: "id-projet-3",
    title: "Conception d'une infrastructure type \"laboratoire\"",
    category: "Infrastructure",
    isoDate: "2026-04-28",
    displayDate: "28/04/2026",
    featured: true,
    image: "./assets/hochland.jpg",
    imageAlt: "Logo Hochland",
    description: "Projet de mon stage de 2ème année de BUT Informatique",
    link: "./project.html?id=id-projet-3",
    linkLabel: "Détails sur demande",

    organization: "Hochland France",
    role: "Stagiaire Administrateur Systèmes et Réseaux",
    duration: "Terminée (10 semaines)",
    lead: "Ce projet était le sujet de mon stage de 2ème année de BUT Informatique : concevoir et déployer une infrastructure Collapsed-Core complète servant de laboratoire d'essais isolé de la production.",

    documents: [
      {
        label: "Télécharger le rapport (PDF)",
        url: "./assets/docs/rapport-stage.pdf"
      }
    ],

    sections: [
      {
        title: "Contexte et enjeux",
        paragraphs: `
          Au sein de la Fromagerie Henri Hutin (Groupe Hochland), les lignes de production tournent en flux tendu : une seule minute d'interruption représente environ 80 000 € de perte. Dans ce contexte, il est impossible de tester une mise à jour ou une nouvelle configuration réseau directement en production.

          L'objectif de ce stage de dix semaines était donc de bâtir un environnement de test complet, strictement isolé mais fidèle à la production, afin de valider les déploiements sans risque, simuler des pannes et répondre aux exigences de sécurité (ISO 27001, NIS2).
        `
      },
      {
        title: "Conception et architecture réseau",
        paragraphs: `
          L'infrastructure repose intégralement sur du matériel récupéré du parc existant, organisé selon un modèle Collapsed-Core : deux commutateurs HPE Aruba 3810M en stacking assurent conjointement les rôles de cœur et de distribution (routage inter-VLAN et filtrage par ACL), reliés à un commutateur d'accès HPE Aruba 2540.

          Le réseau a été découpé en 10 VLANs dédiés (Admin-IT, iLO, ESXi, SAN, vMotion, Infra-Windows, Firewall OPNsense, Staging, Utilisateurs et IoT) afin de cloisonner strictement chaque type de flux.
        `,
        callout: {
          title: "Matériel et standardisation",
          text: "Deux serveurs HPE ProLiant DL380 (Gen9 et Gen10), deux baies SAN (IBM Storwize V5000E et HPE MSA 2060) et les commutateurs Aruba ont été intégrés selon une convention de nommage stricte (BTEST-TYPE-FONCTION-N°) et un étiquetage complet du câblage."
        }
      },
      {
        title: "Mise en œuvre technique",
        paragraphs: "Le déploiement du laboratoire s'est déroulé en quatre grandes phases, du montage physique jusqu'au cloisonnement sécurité :",
        steps: [
          {
            title: "Socle physique et réseau Aruba",
            text: "Montage en baie, câblage, réinitialisation et configuration du stack Aruba 3810M, mise en place des Trunks 802.1Q, du routage inter-VLAN, des ACLs d'administration et de la route statique d'accès."
          },
          {
            title: "Virtualisation VMware et stockage SAN partagé",
            text: "Mise à jour des firmwares via iLO, installation d'ESXi sur clé Dual MicroSD, déploiement de vCenter en cluster avec activation d'EVC (compatibilité Gen9/Gen10) et raccordement des baies SAN en SAS dédié (LUNs VMFS 6) validé par vMotion à chaud."
          },
          {
            title: "Services Windows Server 2022",
            text: "Déploiement de 4 VMs dédiées dans le VLAN 15 : Active Directory (btest.local) avec OU/GPO et modèle Least-Privilege, DNS/DHCP multi-étendues, chaîne de déploiement PXE Zero-Touch (WDS/MDT avec packs de pilotes) et serveur NPS/RADIUS (802.1X)."
          },
          {
            title: "Pare-feu OPNsense et cloisonnement",
            text: "Déploiement d'un pare-feu virtuel OPNsense dans le VLAN 16 avec filtrage stateful et politique Default Deny (recommandations ANSSI/NIS2), garantissant une étanchéité totale vis-à-vis du réseau de production."
          }
        ]
      },
      {
        title: "Bilan et apports",
        paragraphs: `
          Le laboratoire livré est pleinement opérationnel et autonome : l'équipe informatique dispose désormais d'un outil concret pour valider ses mises à jour, exercer ses procédures de reprise d'activité et former de nouveaux collaborateurs sans aucun risque pour l'usine.

          Sur le plan personnel, ce stage m'a permis de monter en compétences sur l'ensemble de la chaîne systèmes et réseaux en environnement industriel, et a débouché sur la poursuite de ma collaboration avec l'entreprise en emploi d'été puis en alternance.
        `
      }
    ],

    tags: ["Aruba 3810M", "VMware ESXi / vCenter", "SAN SAS", "Windows Server 2022", "WDS / MDT", "NPS / 802.1X", "OPNsense"]
  },
{
    id: "id-projet-4",
    title: "Générateur de documents Word pour cours de droit",
    category: "Site internet",
    isoDate: "2026-11-01",
    displayDate: "01/11/2026",
    featured: true,
    image: "./assets/microsoft-word.svg",
    imageAlt: "Logo Microsoft Word",
    description: "Application web qui transforme des notes brutes de cours de droit en documents Word structurés",
    link: "./project.html?id=id-projet-4",
    linkLabel: "Détails sur demande",

    organization: "Projet personnel",
    role: "Étudiant",
    duration: "En cours",
    lead: "Un side project né à la maison : ma copine, étudiante en droit, perdait un temps fou à mettre ses cours en page sous Word. Étudiant en informatique, j'ai développé un petit outil web pour automatiser tout ça à partir d'un simple copier-coller.",

    documents: [],
    externalLinks: [
      {
        label: "Accéder à l'application",
        url: "https://docx-generator.remicrochet.fr/"
      }
    ],

    sections: [
      {
        title: "Pourquoi ce projet ?",
        paragraphs: `
          Tout est parti d'un constat très concret : en droit, prendre des notes en amphi oblige à taper vite, puis à passer des heures sous Word à hiérarchiser le plan, harmoniser les couleurs et mettre en valeur les articles de loi ou les arrêts de jurisprudence. Autant de temps perdu sur de la mise en forme au lieu de réviser.

          Le projet s'est donc construit à deux : elle apporte le regard d'utilisatrice sur ce qui compte vraiment dans un cours de droit, et je m'occupe de la partie technique. L'objectif reste volontairement simple : coller un cours brut et récupérer en quelques secondes un fichier .docx propre et prêt à réviser.
        `
      },
      {
        title: "Fonctionnement",
        paragraphs: `
          L'application reste volontairement légère et tourne entièrement dans le navigateur (HTML, CSS et JavaScript modulaires, sans serveur ni base de données). Elle associe un parser basé sur des expressions régulières, taillé pour la structure des plans juridiques, à une librairie de génération de fichiers Word.
        `,
        callout: {
          title: "Spécialisé pour le droit",
          text: "Six niveaux hiérarchiques sont détectés automatiquement (Thème, Chapitre, Sections, Sous-sections, Points de détail), ainsi que les références juridiques (articles de loi et jurisprudence)."
        },
        steps: [
          {
            title: "Personnalisation du style",
            text: "Choix d'une palette de couleurs, d'une police (ex. Garamond), d'un en-tête de cours et d'une légende optionnelle, avec réglage fin par niveau."
          },
          {
            title: "Analyse du texte brut",
            text: "Détection automatique du plan à partir de la numérotation et mise en valeur des articles de loi et arrêts dès le collage du cours."
          },
          {
            title: "Aperçu en direct et export .docx",
            text: "Prévisualisation immédiate du rendu dans le navigateur, puis téléchargement direct du document Word prêt à être imprimé ou partagé."
          }
        ]
      },
      {
        title: "Évolutions",
        paragraphs: `
          Sans prétendre remplacer un traitement de texte complet, l'outil remplit exactement son rôle : supprimer la corvée de mise en page sur les cours de droit.

          C'est un projet personnel vivant qui s'améliore au fil des semestres et des retours d'utilisation réels, principalement pour affiner les règles de parsing sur des plans complexes et ajouter de nouvelles palettes.
        `
      }
    ],

    tags: ["HTML / CSS", "JavaScript", "Regex", "Génération .docx", "Droit"]
  },
  {
    id: "id-projet-5",
    title: "Rapport d'alternance en ligne",
    category: "Site internet",
    isoDate: "2026-12-16",
    displayDate: "16/12/2026",
    featured: true,
    image: "./assets/project-placeholder.svg",
    imageAlt: "Aperçu du site dédié au rapport d'alternance",
    description: "Site web dédié proposant une version digitale de mon compte rendu d'alternance, en complément du rapport papier",
    link: "./project.html?id=id-projet-5",
    linkLabel: "Voir le projet",

    organization: "Projet personnel",
    role: "Alternant",
    duration: "En cours",
    lead: "Plutôt que de limiter mon compte rendu d'alternance à un document figé, j'ai conçu un site web dédié pour en proposer une version digitale accessible en ligne, en complément du rapport papier traditionnel.",

    documents: [],
    externalLinks: [
      {
        label: "Visiter le site dédié",
        url: "https://alternance-but3.remicrochet.fr/"
      }
    ],

    sections: [
      {
        title: "Pourquoi une version digitale ?",
        paragraphs: `
          Un rapport d'alternance reste généralement cantonné à un format papier ou PDF consulté uniquement lors de l'évaluation, avant d'être rangé. Créer un site web dédié permet de sortir de ce cadre traditionnel pour proposer un support plus moderne, direct et agréable à parcourir depuis n'importe quel navigateur.

          Cette démarche répond aussi à une volonté de présence sur internet : rendre mon parcours lisible et partageable auprès d'un public plus large — recruteurs, professionnels ou curieux — au-delà du seul cercle universitaire.
        `
      },
      {
        title: "Une approche pensée en complément du papier",
        paragraphs: `
          Le site ne remplace pas l'exercice académique classique : il le complète. L'idée est d'offrir une vitrine web claire pour découvrir l'alternance facilement, tout en conservant le sérieux et l'exhaustivité d'un rapport rédigé dans les règles.
        `,
        callout: {
          title: "Deux supports complémentaires",
          text: "Une version papier classique du rapport reste rédigée en parallèle et sera directement téléchargeable depuis le site dédié, laissant le choix entre consultation web et lecture traditionnelle."
        },
        steps: [
          {
            title: "Sortir du format traditionnel",
            text: "Proposer une alternative web au rapport classique pour rendre le compte rendu plus vivant et immédiat à consulter."
          },
          {
            title: "Toucher un plus grand public",
            text: "Disposer d'un lien simple à partager sur un CV, un portfolio ou des profils professionnels pour valoriser l'expérience en ligne."
          },
          {
            title: "Centraliser la version téléchargeable",
            text: "Rendre le rapport papier accessible en téléchargement directement sur le site afin de réunir les deux formats au même endroit."
          }
        ]
      },
      {
        title: "Un support évolutif",
        paragraphs: `
          Contrairement à un document figé une fois imprimé, cette version digitale accompagne l'avancement de l'année et s'enrichit progressivement jusqu'à la mise à disposition du rapport final.

          Dans ce portfolio, ce site fait le lien entre la présentation de mes projets techniques pris séparément et une vue d'ensemble plus accessible de mon alternance.
        `
      }
    ],

    tags: ["HTML / CSS", "JavaScript", "Web", "Alternance", "UX / UI"]
  }
];