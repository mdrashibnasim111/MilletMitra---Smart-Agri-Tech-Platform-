import { PlaceHolderImages } from './placeholder-images';
import type { UserRole } from './roles';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';
const findImageHint = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageHint || '';

export const products = [
  {
    id: 'prod_001',
    name: 'Organic Pearl Millet (Bajra)',
    seller: 'Maa Durga FPO',
    price: 55.00,
    unit: 'kg',
    rating: 4.5,
    reviews: 120,
    image: {
      src: findImage('prod_001'),
      hint: findImageHint('prod_001'),
    },
    certifications: ['Organic Certified', 'FSSAI Approved'],
    description: 'High-quality, sun-dried pearl millet sourced directly from farms in Rajasthan. Rich in magnesium, iron, and fiber.'
  },
  {
    id: 'prod_002',
    name: 'Natural Finger Millet (Ragi)',
    seller: 'Sahyadri SHG',
    price: 60.00,
    unit: 'kg',
    rating: 4.8,
    reviews: 250,
    image: {
      src: findImage('prod_002'),
      hint: findImageHint('prod_002'),
    },
    certifications: ['Non-GMO', 'FSSAI Approved'],
    description: 'A powerhouse of calcium and other vital nutrients. Perfect for making healthy rotis, dosas, and porridges.'
  },
  {
    id: 'prod_003',
    name: 'Unpolished Foxtail Millet',
    seller: 'Deccan Millet Collective',
    price: 75.00,
    unit: 'kg',
    rating: 4.7,
    reviews: 180,
    image: {
      src: findImage('prod_003'),
      hint: findImageHint('prod_003'),
    },
    certifications: ['Organic Certified'],
    description: 'Gluten-free and rich in protein, this foxtail millet is ideal for managing blood sugar levels. Great for upma and pilaf.'
  },
  {
    id: 'prod_004',
    name: 'Premium Sorghum Grains (Jowar)',
    seller: 'Vidarbha Farmers Union',
    price: 48.00,
    unit: 'kg',
    rating: 4.6,
    reviews: 95,
    image: {
      src: findImage('prod_004'),
      hint: findImageHint('prod_004'),
    },
    certifications: ['FSSAI Approved'],
    description: 'Whole grain jowar, packed with antioxidants and policosanols. A healthy alternative to refined flour.'
  },
  {
    id: 'prod_005',
    name: 'Kodo Millet',
    seller: 'Bundelkhand Organics',
    price: 80.00,
    unit: 'kg',
    rating: 4.4,
    reviews: 70,
    image: {
      src: findImage('prod_005'),
      hint: findImageHint('prod_005'),
    },
    certifications: ['Organic Certified', 'Fair Trade'],
    description: 'Easily digestible and rich in dietary fiber and B vitamins. Sourced from the tribal regions of central India.'
  },
  {
    id: 'prod_006',
    name: 'Barnyard Millet',
    seller: 'Himalayan Agri-Producers',
    price: 90.00,
    unit: 'kg',
    rating: 4.9,
    reviews: 150,
    image: {
      src: findImage('prod_006'),
      hint: findImageHint('prod_006'),
    },
    certifications: ['Organic Certified'],
    description: 'Lowest in carbohydrates and highest in fiber among all millets. Excellent for weight management.'
  },
];

type User = {
  id: string;
  name: string;
  role: UserRole;
  location: string;
  status: 'Active' | 'Pending Approval';
  avatar: string;
};

export const users: User[] = [
  { id: 'user_001', name: 'Rajesh Kumar', role: 'farmer_shg', location: 'Jaipur, Rajasthan', status: 'Active', avatar: findImage('user_1') },
  { id: 'user_002', name: 'Priya Sharma', role: 'consumer', location: 'Mumbai, Maharashtra', status: 'Active', avatar: findImage('user_2') },
  { id: 'user_003', name: 'Millet Foods Inc.', role: 'processor_startup', location: 'Bengaluru, Karnataka', status: 'Active', avatar: findImage('user_3') },
  { id: 'user_004', name: 'Sunita Devi', role: 'farmer_shg', location: 'Ranchi, Jharkhand', status: 'Pending Approval', avatar: 'https://picsum.photos/seed/204/100/100' },
  { id: 'user_005', name: 'Amit Singh', role: 'consumer', location: 'Delhi, India', status: 'Active', avatar: 'https://picsum.photos/seed/205/100/100' },
];

export const orders = [
    { id: 'ORD_001', customer: 'Priya Sharma', date: '2023-10-26', total: 120.00, status: 'Delivered', items: 2 },
    { id: 'ORD_002', customer: 'Amit Singh', date: '2023-10-28', total: 75.00, status: 'Shipped', items: 1 },
    { id: 'ORD_003', customer: 'Priya Sharma', date: '2023-10-29', total: 250.00, status: 'Processing', items: 3 },
    { id: 'ORD_004', customer: 'Rohan Verma', date: '2023-10-30', total: 48.00, status: 'Delivered', items: 1 },
    { id: 'ORD_005', customer: 'Nisha Gupta', date: '2023-10-30', total: 90.00, status: 'Pending', items: 1 },
]

export const reviews = [
  { 
    id: 'rev_001', 
    author: 'Priya S.',
    rating: 5,
    date: '2023-09-15',
    text: 'Excellent quality Ragi! It was fresh and clean. Made very soft rotis. Will definitely buy again from Sahyadri SHG.'
  },
  { 
    id: 'rev_002', 
    author: 'Amit K.',
    rating: 4,
    date: '2023-09-12',
    text: 'The pearl millet was good, but the packaging could be better. The product itself is high quality.'
  },
  { 
    id: 'rev_003', 
    author: 'Sunita M.',
    rating: 5,
    date: '2023-09-10',
    text: 'I love the foxtail millet. It\'s so versatile and healthy. Great service from Deccan Millet Collective.'
  },
];

export const dashboardStats = {
  totalSales: '₹1,25,430',
  salesChange: '+12.5%',
  newOrders: '215',
  ordersChange: '+5.2%',
  topProduct: 'Natural Finger Millet (Ragi)',
  farmerGrowth: '32',
  farmerGrowthChange: '+8%',
};

export const salesData = [
  { month: 'Jan', sales: 4000 },
  { month: 'Feb', sales: 3000 },
  { month: 'Mar', sales: 5000 },
  { month: 'Apr', sales: 4500 },
  { month: 'May', sales: 6000 },
  { month: 'Jun', sales: 5500 },
];

export const productCategories = [
  { category: 'Finger Millet', value: 400 },
  { category: 'Pearl Millet', value: 300 },
  { category: 'Foxtail Millet', value: 250 },
  { category: 'Sorghum', value: 200 },
  { category: 'Other', value: 150 },
];
