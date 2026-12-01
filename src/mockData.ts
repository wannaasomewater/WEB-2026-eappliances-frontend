import type { Appliance } from './api/Api';

const BASE = import.meta.env.BASE_URL;

export const mockAppliances: Appliance[] = [
  { 
    id: 1, 
    name: 'Холодильник Samsung', 
    power: 350, 
    frequency: 50, 
    price: 120000, 
    image: `${BASE}assets/refrigerator.jpg`, 
    video: `${BASE}assets/refrigerator.mp4`, 
    likes: 12 
  },
  { 
    id: 2, 
    name: 'Бэкенд Утюг', 
    power: 1500, 
    frequency: 50, 
    price: 3000, 
    image: `${BASE}assets/refrigerator.jpg`, 
    video: `${BASE}assets/refrigerator.mp4`, 
    likes: 3 
  },
];
