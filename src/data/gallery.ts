export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  { id: 1, src: '/images/massage-treatment-room.jpg',  alt: 'Cabine de soins esthétiques', category: 'Soins' },
  { id: 2, src: '/images/massage-room1.jpg', alt: 'Salle de massage', category: 'Massages' },
  { id: 3, src: '/images/hammam2.jpg',        alt: 'Hammam traditionnel', category: 'Hammam' },
  { id: 4, src: '/images/jacuzzi.jpg',        alt: 'Hydrothérapie jacuzzi', category: 'Hydrothérapie' },
  { id: 5, src: '/images/massage-treatment-room.jpg',  alt: 'Salle de soins visage', category: 'Soins' },
  { id: 6, src: '/images/massage-room2.jpg', alt: 'Salle de massage double', category: 'Massages' },
  { id: 7, src: '/images/massage-treatment-room.jpg',  alt: 'Cabine esthétique', category: 'Soins' },
  { id: 8, src: '/images/massage-room3.jpg', alt: 'Espace massage', category: 'Massages' },
  { id: 9, src: '/images/massage-room4.jpg', alt: 'Salle de relaxation', category: 'Massages' },
];

