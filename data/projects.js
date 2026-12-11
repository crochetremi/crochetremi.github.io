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
    lead: "Texte d'introduction / accroche du projet.",

    documents: [
      {
        label: "Télécharger le rapport (PDF)",
        url: "./assets/docs/document.pdf"
      }
    ],

    sections: [
      {
        title: "Titre de la section 1",
        paragraphs: `
          Paragraphe 1 de la section 1.

          Paragraphe 2 de la section 1.
        `
      },
      {
        title: "Titre de la section 2",
        paragraphs: `
          Paragraphe 1 de la section 2.

          Paragraphe 2 de la section 2.
        `,
        callout: {
          title: "Titre de l'encadré",
          text: "Texte de l'encadré."
        }
      },
      {
        title: "Titre de la section 3",
        paragraphs: "Texte d'introduction des étapes.",
        steps: [
          {
            title: "Titre étape 1",
            text: "Description de l'étape 1."
          },
          {
            title: "Titre étape 2",
            text: "Description de l'étape 2."
          },
          {
            title: "Titre étape 3",
            text: "Description de l'étape 3."
          },
          {
            title: "Titre étape 4",
            text: "Description de l'étape 4."
          }
        ]
      },
      {
        title: "Titre de la section 4",
        paragraphs: `
          Paragraphe 1 de la section 4.

          Paragraphe 2 de la section 4.
        `
      }
    ],

    tags: ["Tag 1", "Tag 2", "Tag 3"]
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

    documents: [
      {
        label: "Télécharger le rapport (PDF)",
        url: "./assets/docs/document.pdf"
      }
    ],

    sections: [
      {
        title: "Titre de la section 1",
        paragraphs: `
          Paragraphe 1 de la section 1.

          Paragraphe 2 de la section 1.
        `
      },
      {
        title: "Titre de la section 2",
        paragraphs: `
          Paragraphe 1 de la section 2.

          Paragraphe 2 de la section 2.
        `,
        callout: {
          title: "Titre de l'encadré",
          text: "Texte de l'encadré."
        }
      },
      {
        title: "Titre de la section 3",
        paragraphs: "Texte d'introduction des étapes.",
        steps: [
          {
            title: "Titre étape 1",
            text: "Description de l'étape 1."
          },
          {
            title: "Titre étape 2",
            text: "Description de l'étape 2."
          },
          {
            title: "Titre étape 3",
            text: "Description de l'étape 3."
          },
          {
            title: "Titre étape 4",
            text: "Description de l'étape 4."
          }
        ]
      },
      {
        title: "Titre de la section 4",
        paragraphs: `
          Paragraphe 1 de la section 4.

          Paragraphe 2 de la section 4.
        `
      }
    ],

    tags: ["Tag 1", "Tag 2", "Tag 3"]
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
    title: "Générateur de documents Word",
    category: "Site internet",
    isoDate: "2026-11-01",
    displayDate: "01/11/2026",
    featured: true,
    image: "./assets/microsoft-word.svg",
    imageAlt: "Logo Microsoft Word",
    description: "Application web permettant de générer des documents Word à partir de texte brut",
    link: "./project.html?id=id-projet-4",
    linkLabel: "Détails sur demande",

    organization: "Projet personnel",
    role: "Étudiant",
    duration: "En cours",
    lead: "Je prenais des notes pour mon cours de droit, et je perdais trop de temps à remettre la mise en page au propre alors pourquoi pas l'automatiser ? ",

    documents: [
      {
        label: "Télécharger le rapport (PDF)",
        url: "./assets/docs/document.pdf"
      }
    ],

    sections: [
      {
        title: "Titre de la section 1",
        paragraphs: `
          Paragraphe 1 de la section 1.

          Paragraphe 2 de la section 1.
        `
      },
      {
        title: "Titre de la section 2",
        paragraphs: `
          Paragraphe 1 de la section 2.

          Paragraphe 2 de la section 2.
        `,
        callout: {
          title: "Titre de l'encadré",
          text: "Texte de l'encadré."
        }
      },
      {
        title: "Titre de la section 3",
        paragraphs: "Texte d'introduction des étapes.",
        steps: [
          {
            title: "Titre étape 1",
            text: "Description de l'étape 1."
          },
          {
            title: "Titre étape 2",
            text: "Description de l'étape 2."
          },
          {
            title: "Titre étape 3",
            text: "Description de l'étape 3."
          },
          {
            title: "Titre étape 4",
            text: "Description de l'étape 4."
          }
        ]
      },
      {
        title: "Titre de la section 4",
        paragraphs: `
          Paragraphe 1 de la section 4.

          Paragraphe 2 de la section 4.
        `
      }
    ],

    tags: ["Tag 1", "Tag 2", "Tag 3"]
  }
];