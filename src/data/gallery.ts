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
  { id: 6, src: '/images/massage-head.jpg', alt: 'Soin du visage', category: 'Soins' },
  { id: 7, src: '/images/massage-treatment-room.jpg',  alt: 'Cabine esthétique', category: 'Soins' },
  { id: 8, src: '/images/hammam1.jpg', alt: 'Hammam traditionnel', category: 'Hammam' },
  { id: 9, src: '/images/massage-treatment-room.jpg', alt: 'Cabine de soins esthétiques', category: 'Soins' },
];

