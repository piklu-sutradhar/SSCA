import type { GalleryAlbum } from '../types';

export const galleryData: GalleryAlbum[] = [
  {
    id: '5',
    title: 'Durga Puja 2024',
    description: 'Celebrating Durga Puja with our community',
    coverImage: '', // Will be set dynamically
    date: '2024-10-15',
    images: [] // Will be populated dynamically
  },
  {
    id: '1',
    title: 'Cultural Events 2025',
    description: 'A collection of our cultural celebrations and festivals',
    coverImage: '/images/gallery/event6.jpg',
    date: '2025-07-01',
    images: [
      {
        id: '1-1',
        imageUrl: '/images/gallery/event6.jpg',
        title: 'Arts and Crafts Fair',
        description: 'Local artists showcasing their work',
        date: '2025-07-01',
      },
      {
        id: '1-2',
        imageUrl: '/images/gallery/event8.jpg',
        title: 'Music in the Park',
        description: 'Local musicians performing for the community',
        date: '2025-08-01',
      },
    ]
  },
  {
    id: '2',
    title: 'Community Service',
    description: 'Our community service initiatives and volunteer work',
    coverImage: '/images/gallery/event1.jpg',
    date: '2025-03-15',
    images: [
      {
        id: '2-1',
        imageUrl: '/images/gallery/event1.jpg',
        title: 'Community Cleanup Day',
        description: 'Volunteers helping to clean up local parks',
        date: '2025-03-15',
      },
      {
        id: '2-2',
        imageUrl: '/images/gallery/event2.jpg',
        title: 'Annual Food Drive',
        description: 'Community members donating food for local families',
        date: '2025-04-20',
      },
      {
        id: '2-3',
        imageUrl: '/images/gallery/event5.jpg',
        title: 'Tree Planting Initiative',
        description: 'Volunteers planting trees in the neighborhood',
        date: '2025-06-15',
      }
    ]
  },
  {
    id: '3',
    title: 'Youth & Senior Activities',
    description: 'Programs and events for our youth and senior members',
    coverImage: '/images/gallery/event3.jpg',
    date: '2025-05-10',
    images: [
      {
        id: '3-1',
        imageUrl: '/images/gallery/event3.jpg',
        title: 'Youth Sports Tournament',
        description: 'Local youth participating in sports activities',
        date: '2025-05-10',
      },
      {
        id: '3-2',
        imageUrl: '/images/gallery/event4.jpg',
        title: 'Senior Center Activities',
        description: 'Senior community members enjoying social activities',
        date: '2025-06-05',
      },
      {
        id: '3-3',
        imageUrl: '/images/gallery/event9.jpg',
        title: 'Back to School Drive',
        description: 'School supply distribution for local students',
        date: '2025-08-15',
      }
    ]
  },
  {
    id: '4',
    title: 'Garden & Nature',
    description: 'Our gardening initiatives and nature-related activities',
    coverImage: '/images/gallery/event7.jpg',
    date: '2025-07-15',
    images: [
      {
        id: '4-1',
        imageUrl: '/images/gallery/event7.jpg',
        title: 'Community Garden Opening',
        description: 'Opening ceremony of the new community garden',
        date: '2025-07-15',
      }
    ]
  }
];

export default galleryData;
