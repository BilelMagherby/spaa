export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  { id: 1, src: '/images/massage-room1.jpg', alt: 'Salle de massage', category: 'Massages' },
  { id: 2, src: '/images/jacuzzi.jpg', alt: 'Hydrothérapie jacuzzi', category: 'Hydrothérapie' },
  { id: 3, src: '/images/massage-treatment-room.jpg', alt: 'Salle de soins visage', category: 'Soins' },
  { id: 4, src: '/images/massage-head.jpg', alt: 'Soin du visage', category: 'Soins' },
  { id: 5, src: '/images/massage-treatment-room.jpg', alt: 'Cabine esthétique', category: 'Soins' },
];

