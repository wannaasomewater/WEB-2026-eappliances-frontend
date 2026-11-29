import type { Appliance } from './api/Api';

export const mockAppliances: Appliance[] = [
  { 
    id: 1, 
    name: 'Холодильник Samsung', 
    power: 350, 
    frequency: 50, 
    price: 120000, 
    image: '/refrigerator.jpg', 
    video: '', 
    likes: 12 
  },
  { 
    id: 2, 
    name: 'Бэкенд Утюг', 
    power: 1500, 
    frequency: 50, 
    price: 3000, 
    image: 'https://placehold.co/300x200?text=Iron', 
    video: '', 
    likes: 3 
  },
];
