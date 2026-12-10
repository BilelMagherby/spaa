// Services data
export interface Massage {
  name: string;
  description: string;
  duration: string;
  price: string;
  image?: string;
}

export interface EstheticService {
  name: string;
  price: string;
}

export interface Rituel {
  id: number;
  title: string;
  services: string[];
  price_eur: string;
  price_dt: string;
}

export interface Cure {
  id: number;
  name: string;
  duration: string;
  price: string;
  includes: string[];
  image: string;
}

export const rituels: Rituel[] = [
  {
    id: 1,
    title: 'Rituel 1',
    services: ['Hammam', 'Gommage', "Enveloppement D'argile", 'Sauna', 'Massage 50 min'],
    price_eur: '55 €',
    price_dt: '190 DT',
  },
  {
    id: 2,
    title: 'Rituel 2',
    services: ['Hammam', 'Gommage', "Enveloppement D'argile", 'Sauna', 'Massage 50 min', 'Soin de Visage'],
    price_eur: '85 €',
    price_dt: '290 DT',
  },
];

export const estheticServices: EstheticService[] = [
  { name: 'Pose Masque',            price: '60 DT'  },
  { name: 'Modelage visage',        price: '60 DT'  },
  { name: 'Nettoyage de peau',      price: '120 DT' },
  { name: 'Soin basique de visage', price: '150 DT' },
  { name: 'Soin lifting visage',    price: '180 DT' },
  { name: 'Soin double jeunesse',   price: '220 DT' },
  { name: 'Beauté des Mains',       price: '60 DT'  },
  { name: 'Beauté des pieds',       price: '120 DT' },
];

export const massages: Massage[] = [
  {
    name: 'Abhyanga',
    description:
      "Massage de la tête aux pieds qui permet d'évacuer les toxines et de recharger le corps en énergie positive. Le masseur presse les carrefours de la circulation lymphatique et veineuse pour en équilibrer les flux ; idéal pour les insomniaques.",
    duration: '50 min',
    price: '150 DT',
    image: '/images/massage-head.jpg',
  },
  {
    name: 'Réflexologie plantaire',
    description:
      "Technique de santé millénaire utilisée par les Égyptiens et les Chinois, la réflexologie plantaire libère les facultés d'auto-guérison du corps. Elle réduit les tensions, active la circulation sanguine et lymphatique, régule l'influx nerveux et favorise l'équilibre physiologique.",
    duration: '30 min',
    price: '85 DT',
    image: '/images/massage-room1.jpg',
  },
  {
    name: 'Massage anti-cellulite',
    description:
      'Technique de modelage profond, manuelle ou mécanique, conçue pour déstocker les graisses, activer la circulation sanguine et lymphatique.',
    duration: '30 min',
    price: '70 DT',
    image: '/images/massage-treatment-room.jpg',
  },
  {
    name: 'Massage aux Pierres Chaudes',
    description:
      "Permet d'offrir un contraste thermique sur le corps. La chaleur favorise la détente des muscles et des tensions naturelles du corps et rétablit son flux énergétique.",
    duration: '50 min',
    price: '160 DT',
    image: '/images/massage-head.jpg',
  },
  {
    name: 'Massage Relaxant – Complet du corps',
    description:
      "Permettant de redonner souplesse, élasticité aux muscles et libérer les différentes tensions.",
    duration: '30 min',
    price: '70 DT',
    image: '/images/massage-room1.jpg',
  },
  {
    name: 'Massage Californien',
    description:
      "Massage complet du corps, ses pétrissages détendent les tensions. Il soulage le mal du dos, élimine les toxines, améliore la digestion, réduit la constipation et active la circulation sanguine.",
    duration: '40 min',
    price: '120 DT',
    image: '/images/massage-head.jpg',
  },
  {
    name: 'Massage Indien',
    description:
      "Technique traditionnelle issue de l'Ayurveda. Il utilise des mouvements doux, profonds et rythmiques avec des huiles naturelles pour détendre les muscles, stimuler la circulation sanguine et lymphatique.",
    duration: '50 min',
    price: '160 DT',
    image: '/images/massage-treatment-room.jpg',
  },
  {
    name: 'Massage Orientale',
    description:
      "Un massage du corps complet. L'huile essentielle de rose fait de gestes lents mais précis pour obtenir une sensation de relâchement intense.",
    duration: '50 min',
    price: '120 DT',
    image: '/images/massage-head.jpg',
  },
  {
    name: 'Massage Spécial Dos',
    description:
      "Insistant sur la région dorsale, il cible réellement les tensions du dos, des jambes et les dénoue en profondeur, pour une décontraction totale.",
    duration: '30 min',
    price: '85 DT',
    image: '/images/massage-room1.jpg',
  },
];

export const cures: Cure[] = [
  {
    id: 1,
    name: 'Cure Anti-Stress',
    duration: '3 jours',
    price: '540 DT',
    includes: ["Soin d'hydrothérapie", "Soin d'enveloppement d'algues", 'Massage spécifique'],
    image: '/images/jacuzzi.jpg',
  },
  {
    id: 2,
    name: 'Cure Jambes Lourdes',
    duration: '3 jours',
    price: '540 DT',
    includes: ["Soin d'hydrothérapie", 'Soin d\'enveloppement cryothérapie', 'Drainage lymphatique'],
    image: '/images/jacuzzi.jpg',
  },
  {
    id: 3,
    name: 'Cure Spécial Dos',
    duration: '3 jours',
    price: '500 DT',
    includes: ["Soin d'hydrothérapie", 'Enveloppement de cryothérapie', 'Massage spécifique'],
    image: '/images/massage-treatment-room.jpg',
  },
];

// All service names for the contact form dropdown
export const allServiceNames: string[] = [
  // Rituels
  'Rituel 1 – Hammam + Gommage + Argile + Sauna + Massage 50min',
  'Rituel 2 – Rituel 1 + Soin de Visage',
  // Esthétique
  'Pose Masque',
  'Modelage visage',
  'Nettoyage de peau',
  'Soin basique de visage',
  'Soin lifting visage',
  'Soin double jeunesse',
  'Beauté des Mains',
  'Beauté des pieds',
  // Massages
  'Abhyanga',
  'Réflexologie plantaire',
  'Massage anti-cellulite',
  'Massage aux Pierres Chaudes',
  'Massage Relaxant – Complet du corps',
  'Massage Californien',
  'Massage Indien',
  'Massage Orientale',
  'Massage Spécial Dos',
  // Cures
  'Cure Anti-Stress (3 jours)',
  'Cure Jambes Lourdes (3 jours)',
  'Cure Spécial Dos (3 jours)',
];

