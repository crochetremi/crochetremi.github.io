export const cvData = {
  profileSummary: 'Passionné par l\'automatisation et la fiabilité des infrastructures. J\'administre des environnements virtualisés et déploie des architectures as-code pour garantir la continuité de service en production.',
  pdfUrl: './assets/cv-placeholder.pdf',
  pdfButtonLabel: 'Télécharger le CV (PDF)',

  experiences: [
    {
      period: '09/2026 — Présent',
      role: 'Alternant en Administration Systèmes et Réseaux',
      organization: 'Hochland France - Henri Hutin',
      location: 'Dieue-sur-Meuse, France',
      logo: "/assets/hochland-logo.jpg",
      description: 'Pilotage de la refonte globale de la supervision (migration PRTG vers Zabbix couplée à NetBox/nbxsync) avec définition des seuils critiques, escalades d’astreinte et dashboards. Support N1/N2 (AD, ClearPass, Azure, GLPI/Jira) et projets d’infrastructure (migration clients légers vers LeafOS, stack ELK, simulation GNS3).'
    },
    {
      period: '07/2026 — 08/2026',
      role: 'Technicien Informatique (CDD)',
      organization: 'Hochland France - Henri Hutin',
      location: 'Dieue-sur-Meuse, France',
      description: 'Maintien en condition opérationnelle des équipements bureautiques et industriels sur lignes de production (terminaux MES XTIME, sondes JRI MySirius) et déploiement SCCM. Benchmark de solutions clients légers (10ZiG vs LeafOS), maintenance réseau/Wi-Fi et échanges techniques en anglais avec les équipes internationales du groupe.'
    },
    {
      period: '02/2026 — 04/2026',
      role: 'Stagiaire en Administration Systèmes et Réseaux',
      organization: 'Hochland France - Henri Hutin',
      location: 'Dieue-sur-Meuse, France',
      description: 'Conception et déploiement de A à Z d’un laboratoire d’essais isolé : architecture réseau collapsed-core (Aruba 3810M en stacking, VLANs, ACLs) et cluster VMware HA/vMotion sur stockage SAN. Implémentation des services Windows Server (AD, DNS, DHCP, déploiement PXE WDS/MDT) et sécurisation des flux via pare-feu OPNsense et 802.1X (RADIUS/NPS).'
    }
  ],

  education: [
    {
      period: '2024 — 2027',
      degree: 'BUT Informatique — Parcours DACS',
      school: 'IUT Nancy-Charlemagne (Université de Lorraine)',
      logo: "/assets/universite-lorraine.png", 
      location: 'Nancy, France',
      details: 'Parcours Déploiement d’Applications Communicantes et Sécurisées (Niveau L3). Troisième année réalisée en alternance.'
    },
    {
      period: '2021 — 2024',
      degree: 'Baccalauréat Général',
      school: 'Lycée Jean-Auguste Margueritte',
      location: 'Verdun, France',
      details: 'Mention Très Bien — Section Européenne.'
    }
  ],

  skills: [
    {
      category: 'Supervision & Observabilité',
      groups: [
        {
          label: 'Monitoring & Astreinte',
          items: ['Zabbix 7/8', 'PRTG', 'Opsgenie']
        },
        {
          label: 'Logs & Référentiel',
          items: ['ELK', 'Graylog', 'NetBox', 'nbxsync']
        }
      ]
    },
    {
      category: 'Réseau & Sécurité',
      groups: [
        {
          label: 'Switching, Wi-Fi & NAC',
          items: ['Aruba', 'ClearPass', '802.1X / RADIUS', 'Cisco']
        },
        {
          label: 'Pare-feu & Outils',
          items: ['OPNsense', 'Check Point', 'NetDisco', 'GNS3']
        }
      ]
    },
    {
      category: 'Systèmes & Virtualisation',
      groups: [
        {
          label: 'Virtualisation & Matériel',
          items: ['VMware ESXi', 'vCenter / HA', 'Serveurs HPE', 'Stockage SAN']
        },
        {
          label: 'OS & Cloud',
          items: ['Windows Server', 'Active Directory', 'Debian Linux', 'Microsoft Azure']
        }
      ]
    },
    {
      category: 'Poste de travail & Exploitation',
      groups: [
        {
          label: 'Déploiement',
          items: ['SCCM', 'WDS / MDT']
        },
        {
          label: 'Clients légers',
          items: ['LeafOS', 'Stratodesk', '10ZiG']
        },
        {
          label: 'ITSM & Documentation',
          items: ['GLPI', 'Jira ITSM', 'Matrix42', 'Confluence']
        }
      ]
    },
    {
      category: 'Industriel & IoT',
      groups: [
        {
          label: 'Production & Vidéo',
          items: ['MES GFOS XTIME', 'JRI MySirius', 'Frigate']
        }
      ]
    }
  ],
    languages: [
    { name: 'Français', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Professionnel (Cambridge B2)' }
  ]
};