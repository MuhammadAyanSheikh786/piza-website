import { Pizza } from './types';

export const pizzas: Pizza[] = [
  {
    id: 'margherita',
    name: 'Margherita',
    description: 'San Marzano tomatoes, fresh buffalo mozzarella, sweet basil, extra virgin olive oil',
    price: 16,
    image: '/pizzas/margherita.jpg',
    category: 'classic',
    tags: ['bestseller'],
  },
  {
    id: 'pepperoni',
    name: 'Pepperoni',
    description: 'Double pepperoni, melted mozzarella, house-made tomato sauce, oregano',
    price: 18,
    image: '/pizzas/pepperoni.jpg',
    category: 'classic',
    tags: ['bestseller'],
  },
  {
    id: 'capricciosa',
    name: 'Capricciosa',
    description: 'Artichoke hearts, Kalamata olives, cremini mushrooms, prosciutto cotto',
    price: 20,
    image: '/pizzas/capricciosa.jpg',
    category: 'classic',
  },
  {
    id: 'marinara',
    name: 'Marinara',
    description: 'San Marzano tomatoes, fresh garlic, wild oregano, extra virgin olive oil',
    price: 14,
    image: '/pizzas/marinara.jpg',
    category: 'vegetarian',
    tags: ['vegan'],
  },
  {
    id: 'bufalina',
    name: 'Bufalina',
    description: 'Buffalo mozzarella, cherry tomatoes confit, basil pesto, pine nuts',
    price: 22,
    image: '/pizzas/bufalina.jpg',
    category: 'specialita',
    tags: ['bestseller'],
  },
  {
    id: 'calzone',
    name: 'Calzone',
    description: 'Folded pizza with ricotta, smoked mozzarella, ham, and wild mushrooms',
    price: 18,
    image: '/pizzas/calzone.jpg',
    category: 'classic',
  },
];

export const categories = [
  { id: 'all', label: 'All Pizza' },
  { id: 'classic', label: 'Classic' },
  { id: 'specialita', label: 'Specialità' },
  { id: 'vegetarian', label: 'Vegetarian' },
] as const;

export const menuPizzaImages = [
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1552539618-7eec9b4d3886?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1579751626657-1f7f10e4c4d5?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1555072956-7758afb20b8e?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1561758033-48d5264ae74b?w=600&h=600&fit=crop',
];

export const heroPizzaImage = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&h=800&fit=crop';

export const aboutImage = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop';
