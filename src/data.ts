import { Property, ServiceItem, TimelineEvent, CoreValue, Article, FaqItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'gestion-immobiliere',
    title: 'Gestion Immobilière',
    titleSecondary: 'Administration Complète',
    description: 'Gestion intégrale de vos biens : recherche de locataires, perception des loyers, entretien régulier et suivi administratif rigoureux.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    icon: 'Key'
  },
  {
    id: 'promotion-immobiliere',
    title: 'Promotion Immobilière',
    titleSecondary: 'Développement de Projets',
    description: 'Conception, financement et réalisation de programmes immobiliers de haut standing répondant aux exigences modernes.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    icon: 'Briefcase'
  },
  {
    id: 'renovation-batiment',
    title: 'Rénovation de Bâtiment',
    titleSecondary: 'Mise aux Normes & Design',
    description: 'Transformation et remise à neuf de vos propriétés pour accroître leur valeur marchande et leur efficacité énergétique.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    icon: 'PenTool'
  },
  {
    id: 'constructions',
    title: 'Constructions',
    titleSecondary: 'Édification Premium',
    description: 'Réalisation sur mesure de villas de luxe, bâtiments commerciaux et résidences avec une qualité de finition irréprochable.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    icon: 'Hammer'
  },
  {
    id: 'amenagement-foncier',
    title: 'Aménagement foncier',
    titleSecondary: 'Viabilisation de Terrains',
    description: 'Préparation technique et administrative des terrains : création de voiries, raccordements réseaux et découpage stratégique.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    icon: 'Map'
  },
  {
    id: 'lotissements',
    title: 'Lotissements',
    titleSecondary: 'Création de Quartiers',
    description: 'Développement de vastes domaines viabilisés offrant un cadre de vie sécurisé, moderne et communautaire.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    icon: 'LayoutDashboard'
  },
  {
    id: 'ventes-parcelles',
    title: 'Ventes de parcelles',
    titleSecondary: 'Terrains Haut de Gamme',
    description: 'Vente de lots viabilisés dans des zones en forte croissance, idéaux pour la construction immédiate ou un retour sur investissement.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    icon: 'MapPin'
  },
  {
    id: 'btp',
    title: 'Bâtiment et travaux publics',
    titleSecondary: 'Ingénierie & Infrastructures',
    description: 'Expertise reconnue dans les grands projets de BTP, assurant la durabilité et le respect strict des cahiers des charges professionnels.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    icon: 'HardHat'
  },
  {
    id: 'intermediation-immobiliere',
    title: 'Intermédiation Immobilières',
    titleSecondary: 'Courtage & Conseil',
    description: 'Mise en relation ultra-sécurisée entre acheteurs, vendeurs et locataires, soutenue par une étude de marché de haute précision.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    icon: 'Handshake'
  }
];

export const propertiesData: Property[] = [
  {
    id: 'prop-1',
    title: 'Villa d\'Exception avec Vue Panoramique',
    location: 'Cocody Ambassades, Abidjan',
    price: '450 000 000 FCFA',
    type: 'buy',
    category: 'residential',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    beds: 6,
    baths: 7,
    area: '1 200 m²',
    description: 'Une somptueuse villa de luxe contemporaine, offrant d\'immenses terrasses en porte-à-faux, une piscine à débordement suspendue et une vue panoramique époustouflante.'
  },
  {
    id: 'prop-2',
    title: 'Penthouse de Prestige aux Parois de Verre',
    location: 'Plateau Heights, Abidjan',
    price: '325 000 000 FCFA',
    type: 'buy',
    category: 'residential',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    beds: 4,
    baths: 4.5,
    area: '480 m²',
    description: 'Penthouse haut de gamme entièrement vitré avec plafonds cathédrales, finitions premium en marbre de Carrare et services de conciergerie 5 Étoiles.'
  },
  {
    id: 'prop-3',
    title: 'Domaine de Luxe & Plage Privée',
    location: 'Assinie Mafia Prestige, Côte d\'Ivoire',
    price: '850 000 000 FCFA',
    type: 'buy',
    category: 'residential',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    beds: 7,
    baths: 8,
    area: '2 100 m²',
    description: 'Propriété d\'envergure nichée au cœur d\'un parc boisé privé de plusieurs hectares avec un héliport privé, un cellier de dégustation d\'exception et sa propre plage.'
  },
  {
    id: 'prop-4',
    title: 'Immeuble de Bureaux & Siège Social',
    location: 'Cocody Boulevard de France, Abidjan',
    price: 'Sur demande',
    type: 'buy',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    area: '8 500 m²',
    description: 'Complexe de bureaux écologiques de classe A+, détenteur de la certification HQE, doté d\'un rooftop paysager et d\'une sécurité biométrique.'
  },
  {
    id: 'prop-5',
    title: 'Appartement de Standing Marcory Zone 4',
    location: 'Zone 4, Marcory, Abidjan',
    price: '1 200 000 FCFA / mois',
    type: 'rent',
    category: 'residential',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    beds: 3,
    baths: 3,
    area: '220 m²',
    description: 'Superbe appartement contemporain entièrement meublé par des designers, situé au cœur du quartier recherché de Zone 4, avec piscine commune et groupe électrogène.'
  },
  {
    id: 'prop-6',
    title: 'Espace Commercial Premium Riviera',
    location: 'Riviera 3, Abidjan, Côte d\'Ivoire',
    price: 'Sur demande',
    type: 'rent',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    area: '650 m²',
    description: 'Bureaux modulables flambant neufs idéalement situés en bordure de voie principale à la Riviera 3. Idéal pour sièges d\'entreprises ou banques.'
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    year: '2015',
    title: 'FONDATION',
    description: 'Création de Caliel Property Management à Abidjan, Côte d\'Ivoire, avec des normes hautement spécialisées.'
  },
  {
    year: '2018',
    title: 'EXPANSION',
    description: 'Ouverture de notre première succursale à Yopougon, et formation de partenariats immobiliers locaux solides.'
  },
  {
    year: '2020',
    title: 'CROISSANCE',
    description: 'Dépassement de 1 000 propriétés premium sous gestion locative structurelle.'
  },
  {
    year: '2023',
    title: 'INNOVATION',
    description: 'Lancement du portail locataire numérique instantané et intégration des objectifs de réduction carbone.'
  },
  {
    year: 'Aujourd\'hui',
    title: 'MAINTENANT',
    description: 'Leader sur le marché prestigieux des syndics immobiliers et de la gestion de propriétés, avec une intégrité absolue.'
  }
];

export const coreValuesData: CoreValue[] = [
  {
    id: 'integrity',
    title: 'INTÉGRITÉ',
    description: 'Nous opérons selon les normes éthiques les plus strictes, assurant une comptabilité transparente pour chaque contrat.',
    iconName: 'Shield'
  },
  {
    id: 'excellence',
    title: 'EXCELLENCE',
    description: 'Engagés à fournir un service de qualité supérieure, à maximiser la valeur des biens et à dépasser les attentes des clients internationaux.',
    iconName: 'Award'
  },
  {
    id: 'partnership',
    title: 'PARTENARIAT',
    description: 'Construire des liens durables basés sur le respect mutuel, une communication proactive et des objectifs partagés.',
    iconName: 'Users'
  }
];

export const articlesData: Article[] = [
  {
    id: 'art-1',
    title: 'L\'avenir de l\'habitat urbain : Le luxe durable en 2024',
    summary: 'Découvrez comment les technologies écologiques modernes fusionnent avec les normes immobilières haut de gamme en Afrique de l\'Ouest pour offrir des villas luxueuses et neutres en carbone.',
    category: 'Conseils en investissement',
    tags: ['Éco-Luxe', 'Durabilité', 'Immobilier Abidjan'],
    date: '18 Mai 2026',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    content: 'Le panorama architectural en Afrique de l\'Ouest connaît une transformation élégante. Les promoteurs et les investisseurs privés reconnaissent que le vrai luxe ne se définit plus uniquement par du marbre importé ou de vastes superficies, mais par l\'efficacité des ressources. À Abidjan, des quartiers comme Cocody et Assinie voient affluer des domaines solaires conçus par des architectes d\'avant-garde. Cet article explore comment l\'investissement précoce dans des portefeuilles certifiés écologiques réduit les dépenses opérationnelles de 40 % tout en attirant des locataires très exigeants.',
    featured: true
  },
  {
    id: 'art-2',
    title: 'Comprendre les régimes de Syndic de Copropriété en Côte d\'Ivoire',
    summary: 'Une analyse approfondie des nouveaux cadres réglementaires municipaux conçus pour protéger et améliorer les normes immobilières dans les grands centres commerciaux.',
    category: 'Gestion Immobilière',
    tags: ['Syndic', 'Droit', 'Abidjan Plateau'],
    date: '22 Avr 2026',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    content: 'La navigation dans les défis de la copropriété de plusieurs unités peut être complexe. La structure juridique d\'un Syndic définit la manière dont les commodités partagées telles que les générateurs de secours, le personnel de sécurité et les frais d\'entretien de la piscine sont capitalisées. Caliel Property Management explique comment des comptes transparents modernes protègent les copropriétaires contre des frais de maintenance inattendus.',
    featured: false
  },
  {
    id: 'art-3',
    title: 'Évaluer les réalités de l\'expertise foncière dans des pôles en croissance',
    summary: 'Les facteurs clés que nos experts évaluent lors du calcul de la vraie valeur des terrains pour les projets commerciaux modernes en Afrique de l\'Ouest.',
    category: 'Tendances du Marché',
    tags: ['Foncier', 'Expertise', 'Investissement'],
    date: '05 Mar 2026',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    content: 'L\'acquisition stratégique de biens immobiliers repose sur une diligence raisonnable méticuleuse. Nos géomètres dédiés examinent l\'intégrité structurelle des sols, la proximité des grandes infrastructures, les plans de zonage locaux et les archives historiques des titres pour formuler des évaluations foncières certifiées.',
    featured: false
  }
];

export const faqData: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Comment gérez-vous la sélection et la vérification des locataires ?',
    answer: 'Nous utilisons un processus de sélection extrêmement rigoureux. Chaque candidat fait l\'objet d\'évaluations de solvabilité, de vérifications de salaire d\'emploi certifiées et de vérifications directes de l\'historique locatif pour préserver l\'intégrité des actifs et garantir un flux de revenus régulier.',
    category: 'management'
  },
  {
    id: 'faq-2',
    question: 'Quels sont vos honoraires de gestion immobilière ?',
    answer: 'Nos honoraires professionnels de gestion sont très compétitifs, transparents et structurés sur mesure en fonction de la taille du portefeuille et des services demandés. Toutes les conditions sont documentées avec une clarté absolue, avec zéro frais administratif caché.',
    category: 'management'
  },
  {
    id: 'faq-3',
    question: 'Comment est gérée la maintenance physique du bâtiment ?',
    answer: 'Nous faisons appel à un panel d\'entreprises partenaires et de maîtres artisans locaux rigoureusement sélectionnés. De plus, nos gestionnaires dédiés effectuent des inspections préventives régulières pour résoudre les problèmes structurels avant qu\'ils ne nécessitent des réparations d\'urgence coûteuses.',
    category: 'management'
  },
  {
    id: 'faq-4',
    question: 'Offrez-vous une assistance d\'urgence en dehors des heures de bureau ?',
    answer: 'Absolument. Nous coordonnons une ligne d\'assistance conciergerie client spécialisée 24h/24 et 7j/7 pour répondre instantanément aux pannes critiques de plomberie, de redondance électrique ou aux menaces soudaines en matière de sécurité structurelle.',
    category: 'management'
  },
  {
    id: 'faq-5',
    question: 'Quelle est votre approche de conseil en investissement pour les fonds internationaux ?',
    answer: 'Nous fournissons des rapports de marché locaux à haute résolution, des simulations de rendements d\'actifs, des autorisations légales de zonage et une gestion de projet administrative pour faciliter l\'entrée de capitaux et une exécution haut de gamme des retours sur investissement.',
    category: 'investment'
  },
  {
    id: 'faq-6',
    question: 'Pouvez-vous aider à vendre un domaine familial de luxe ou un penthouse ?',
    answer: 'Oui, notre division de courtage sur mesure conçoit des campagnes de marketing exclusives, filtre les acheteurs prospectifs fortunés et facilite l\'ensemble des démarches notariales transactionnelles pour une réalisation optimale des ventes.',
    category: 'sales'
  }
];
