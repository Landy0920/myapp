export interface NewsItem {
  id: string;
  title: string;
  status: string;
  date: string;
  datetime: string;
  eyebrow: string;
  headline: string;
  label: string;
  thumbnailImage: string;
  detailImage?: string;
  address: string;
  hours: string;
  phone: string;
  mallLevel: string;
  description: string;
  highlights: string[];
}

export const latestNews: NewsItem[] = [
  {
    id: 'setia-city-mall',
    title: 'My mixed rice',
    status: 'Open now',
    date: '2 May 2025',
    datetime: '2025-05-02',
    eyebrow: 'My mixed rice',
    headline: 'NEW OUTLET',
    label: "WE'RE OPENING",
    thumbnailImage: '/assets/dish-hakka-pork-rice.jpg',
    detailImage: '/assets/mixedricelogo.jpeg',
    address: 'IOI Boulevard, Puchong',
    hours: 'Monday to Friday\nOpen until 10:00 PM',
    phone: '+60 3-7728 1888',
    mallLevel: 'Puchong',
    description: 'Visit this MY Rice House outlet for dine-in, takeaway, member deals, and daily favourites.',
    highlights: ['Grand opening member rewards', 'Dine-in and takeaway available', 'Fresh mixed rice menu'],
  },
  {
    id: 'mid-valley-megamall',
    title: 'MY Rice House Mid Valley Megamall',
    status: 'Opening Soon!',
    date: '15 Jun 2025',
    datetime: '2025-06-15',
    eyebrow: 'Oscar 2013',
    headline: 'NEW OUTLET',
    label: 'COMING SOON',
    thumbnailImage: '/assets/new-outlet-banner-bg.png',
    address: 'Mid Valley Megamall, Lingkaran Syed Putra, Kuala Lumpur',
    hours: 'Opening hours will be announced soon',
    phone: '+60 3-2284 8821',
    mallLevel: 'Coming soon',
    description: 'MY Rice House is preparing a new Mid Valley Megamall outlet with the same comforting rice bowls, roast favourites, and quick lunch sets.',
    highlights: ['Opening updates coming soon', 'Member preview rewards', 'Easy mall pickup planned'],
  },
  {
    id: 'pavilion-bukit-jalil',
    title: 'MY Rice House Pavilion Bukit Jalil',
    status: 'Grand opening rewards available.',
    date: '28 Jun 2025',
    datetime: '2025-06-28',
    eyebrow: 'MY RICE HOUSE',
    headline: 'MEMBER DEAL',
    label: 'LIMITED TIME',
    thumbnailImage: '/assets/new-dishes-ad.jpg',
    address: 'Pavilion Bukit Jalil, Persiaran Jalil 8, Kuala Lumpur',
    hours: '10:00 AM - 10:00 PM daily',
    phone: '+60 3-8092 8821',
    mallLevel: 'Level 1, Dining Loft',
    description: 'Members can enjoy limited-time opening rewards at Pavilion Bukit Jalil with selected rice meals and set upgrades.',
    highlights: ['Limited-time member deal', 'Selected set meal rewards', 'Available while rewards last'],
  },
  {
    id: 'sunway-pyramid',
    title: 'MY Rice House Sunway Pyramid',
    status: 'New lunch set menu launched.',
    date: '8 Jul 2025',
    datetime: '2025-07-08',
    eyebrow: 'MY RICE HOUSE',
    headline: 'NEW MENU',
    label: 'TRY IT TODAY',
    thumbnailImage: '/assets/outlet-menu-reference.png',
    address: 'Sunway Pyramid, Bandar Sunway, Petaling Jaya',
    hours: '10:00 AM - 10:00 PM daily',
    phone: '+60 3-7492 8821',
    mallLevel: 'LG2, Asian Avenue',
    description: 'Drop by Sunway Pyramid for the latest MY Rice House lunch sets, made for quick weekday meals and casual catch-ups.',
    highlights: ['New lunch set menu', 'Weekday-friendly portions', 'Available for dine-in'],
  },
];
