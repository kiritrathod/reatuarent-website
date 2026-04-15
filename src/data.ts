export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Starters' | 'Main Course' | 'Desserts' | 'Drinks';
  image: string;
  chefs: string[];
}

export const DISHES: Dish[] = [
  {
    id: '1',
    name: 'Grand Kathiyavadi Thali',
    description: 'A vibrant explosion of flavors featuring spicy curries, hand-rolled rotlas, and refreshing accompaniments.',
    price: 450,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Amit Shah', 'Chef Priya Patel']
  },
  {
    id: '2',
    name: 'Spicy Bajra Rotlo',
    description: 'Traditional pearl millet flatbread, flame-grilled to perfection and served with spicy garlic chutney.',
    price: 120,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Amit Shah']
  },
  {
    id: '3',
    name: 'Fiery Ringan Bharthu',
    description: 'Smoky roasted eggplant mash tempered with vibrant spices and fresh green chillies.',
    price: 220,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Priya Patel', 'Chef Vikram Rathore']
  },
  {
    id: '4',
    name: 'Tangy Sev Tameta',
    description: 'A zesty tomato curry topped with a generous layer of crunchy, spicy sev.',
    price: 180,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Vikram Rathore']
  },
  {
    id: '5',
    name: 'Garlic Vagharelo Rotlo',
    description: 'Crumbled rotlo tempered with a spicy garlic tadka and fresh yogurt.',
    price: 160,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Amit Shah']
  },
  {
    id: '6',
    name: 'Masala Chaas',
    description: 'Refreshing spiced buttermilk with a hint of roasted cumin and fresh coriander.',
    price: 60,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Priya Patel']
  },
  {
    id: '8',
    name: 'Fresh Lime Soda',
    description: 'Zesty and sparkling lime soda with a touch of black salt and mint.',
    price: 80,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Priya Patel']
  },
  {
    id: '9',
    name: 'Mango Lassi',
    description: 'Creamy yogurt drink blended with sweet Alphonso mangoes.',
    price: 120,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Amit Shah']
  },
  {
    id: '10',
    name: 'Rose Sharbat',
    description: 'Traditional fragrant rose syrup drink served chilled with basil seeds.',
    price: 90,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Priya Patel']
  },
  {
    id: '11',
    name: 'Kokum Sherbet',
    description: 'Tangy and refreshing drink made from the superfruit Kokum, perfect for digestion.',
    price: 85,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1544145945-f904253d0c7b?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Vikram Rathore']
  },
  {
    id: '7',
    name: 'Sweet Sukhadi',
    description: 'A traditional Gujarati sweet made with wheat flour, ghee, and jaggery.',
    price: 150,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1589113155008-103a058344ad?q=80&w=1000&auto=format&fit=crop',
    chefs: ['Chef Vikram Rathore']
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop',
];


