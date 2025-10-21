
import { PlaceHolderImages } from './placeholder-images';
import type { UserRole } from './roles';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';
const findImageHint = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageHint || '';

export type Product = {
  id: string;
  name: string;
  seller: string;
  minPrice: number;
  maxPrice: number;
  unit: string;
  rating: number;
  reviews: number;
  image: {
      src: string;
      hint: string;
  };
  certifications: string[];
  description: string;
  category: string;
  subCategory: string;
};

export const products: Product[] = [
  {
    id: 'prod_004',
    name: 'White Sorghum',
    seller: 'Vidarbha Farmers Union',
    minPrice: 60.00,
    maxPrice: 65.00,
    unit: 'kg',
    rating: 4.8,
    reviews: 1200,
    image: {
      src: findImage('prod_004'),
      hint: findImageHint('prod_004'),
    },
    certifications: ['FSSAI Approved'],
    description: 'White sorghum is a gluten-free ancient grain with a neutral flavor, making it a versatile ingredient for flour, porridge, and salads. It is rich in antioxidants and helps manage cholesterol.',
    category: 'Sorghum (Jowar)',
    subCategory: 'White Sorghum',
  },
  {
    id: 'prod_005',
    name: 'Red Sorghum',
    seller: 'Nature\'s Grain',
    minPrice: 65.00,
    maxPrice: 70.00,
    unit: 'kg',
    rating: 4.7,
    reviews: 950,
    image: {
      src: findImage('prod_005'),
      hint: findImageHint('prod_005'),
    },
    certifications: ['FSSAI Approved'],
    description: 'Red sorghum has a heartier, nuttier flavor than white sorghum and a higher concentration of certain antioxidants. It\'s excellent for brewing, animal feed, and adding color to dishes.',
    category: 'Sorghum (Jowar)',
    subCategory: 'Red Sorghum'
  },
    {
    id: 'prod_012',
    name: 'Organic White Sorghum',
    seller: 'Millet Masters',
    minPrice: 68.00,
    maxPrice: 72.00,
    unit: 'kg',
    rating: 4.9,
    reviews: 800,
    image: {
      src: findImage('prod_012'),
      hint: findImageHint('prod_012'),
    },
    certifications: ['Organic Certified'],
    description: 'Premium organic white sorghum, perfect for gluten-free baking and cooking.',
    category: 'Sorghum (Jowar)',
    subCategory: 'White Sorghum'
  },
  {
    id: 'prod_013',
    name: 'Bulk Red Sorghum',
    seller: 'Farmer\'s Co-op',
    minPrice: 58.00,
    maxPrice: 62.00,
    unit: 'kg',
    rating: 4.6,
    reviews: 1100,
    image: {
      src: findImage('prod_013'),
      hint: findImageHint('prod_013'),
    },
    certifications: [],
    description: 'High-quality red sorghum available in bulk quantities, ideal for commercial use.',
    category: 'Sorghum (Jowar)',
    subCategory: 'Red Sorghum'
  },
   {
    id: 'prod_014',
    name: 'Yellow Sorghum',
    seller: 'Green Farms',
    minPrice: 62.00,
    maxPrice: 66.00,
    unit: 'kg',
    rating: 4.8,
    reviews: 750,
    image: {
      src: findImage('prod_014'),
      hint: findImageHint('prod_014'),
    },
    certifications: ['Non-GMO'],
    description: 'Nutritious yellow sorghum with a slightly sweet flavor, great for porridge and flatbreads.',
    category: 'Sorghum (Jowar)',
    subCategory: 'Yellow Sorghum'
  },
   {
    id: 'prod_015',
    name: 'Premium White Sorghum',
    seller: 'Golden Millets',
    minPrice: 75.00,
    maxPrice: 80.00,
    unit: 'kg',
    rating: 5.0,
    reviews: 450,
    image: {
      src: findImage('prod_015'),
      hint: findImageHint('prod_015'),
    },
    certifications: ['Organic Certified', 'FSSAI Approved'],
    description: 'Top-grade white sorghum, carefully selected for the best quality and taste.',
    category: 'Sorghum (Jowar)',
    subCategory: 'White Sorghum'
  },
  {
    id: 'prod_001',
    name: 'Classic Pearl Millet',
    seller: 'Maa Durga FPO',
    minPrice: 55.00,
    maxPrice: 60.00,
    unit: 'kg',
    rating: 4.9,
    reviews: 2500,
    image: {
      src: findImage('prod_001'),
      hint: findImageHint('prod_001'),
    },
    certifications: ['Organic Certified', 'FSSAI Approved'],
    description: 'High-energy grain with a slightly sweet, nutty flavor. It\'s a staple for making flatbreads (roti), porridge, and fermented drinks. Rich in iron, it helps combat anemia.',
    category: 'Pearl Millet (Bajra)',
    subCategory: 'Classic Pearl Millet'
  },
  {
    id: 'prod_002',
    name: 'Brown Finger Millet',
    seller: 'Sahyadri SHG',
    minPrice: 70.00,
    maxPrice: 75.00,
    unit: 'kg',
    rating: 4.9,
    reviews: 3100,
    image: {
      src: findImage('prod_002'),
      hint: findImageHint('prod_002'),
    },
    certifications: ['Non-GMO', 'FSSAI Approved'],
    description: 'Known as Ragi, finger millet is a powerhouse of calcium and iron. It has an earthy taste and is commonly used to make porridge, dosas, and healthy snacks. It\'s excellent for bone health.',
    category: 'Finger Millet (Ragi)',
    subCategory: 'Brown Finger Millet',
  },
  {
    id: 'prod_003',
    name: 'Foxtail Millet',
    seller: 'Deccan Millet Collective',
    minPrice: 80.00,
    maxPrice: 85.00,
    unit: 'kg',
    rating: 4.8,
    reviews: 1800,
    image: {
      src: findImage('prod_003'),
      hint: findImageHint('prod_003'),
    },
    certifications: ['Organic Certified'],
    description: 'With a texture similar to rice, foxtail millet is great for pilafs, upma, and salads. It is rich in protein and fiber, helping to regulate blood sugar levels and improve digestion.',
    category: 'Foxtail Millet (Kangni)',
    subCategory: 'Foxtail Millet'
  },
  {
    id: 'prod_006',
    name: 'Kodo Millet',
    seller: 'Bundelkhand Organics',
    minPrice: 85.00,
    maxPrice: 90.00,
    unit: 'kg',
    rating: 4.6,
    reviews: 900,
    image: {
      src: findImage('prod_006'),
      hint: findImageHint('prod_006'),
    },
    certifications: ['Organic Certified', 'Fair Trade'],
    description: 'Kodo millet is easily digestible and rich in phytochemicals and antioxidants. It helps in detoxifying the body and is beneficial for postmenopausal women.',
    category: 'Kodo Millet (Kodra)',
    subCategory: 'Kodo Millet',
  },
  {
    id: 'prod_007',
    name: 'Barnyard Millet',
    seller: 'Himalayan Agri-Producers',
    minPrice: 90.00,
    maxPrice: 95.00,
    unit: 'kg',
    rating: 4.8,
    reviews: 1500,
    image: {
      src: findImage('prod_007'),
      hint: findImageHint('prod_007'),
    },
    certifications: ['Organic Certified'],
    description: 'With the lowest carbohydrate content among all millets, barnyard millet is ideal for weight management. It\'s a great rice substitute, especially during fasting periods.',
    category: 'Barnyard Millet (Sanwa)',
    subCategory: 'Barnyard Millet'
  },
  {
    id: 'prod_008',
    name: 'Little Millet',
    seller: 'Eastern Ghats Co-op',
    minPrice: 75.00,
    maxPrice: 80.00,
    unit: 'kg',
    rating: 4.7,
    reviews: 1100,
    image: {
      src: findImage('prod_008'),
      hint: findImageHint('prod_008'),
    },
    certifications: ['Non-GMO'],
    description: 'Little millet cooks faster than other millets. It\'s a good source of B-vitamins and minerals like magnesium. Ideal for those with an active lifestyle and for making quick, nutritious meals.',
    category: 'Little Millet (Kutki)',
    subCategory: 'Little Millet'
  },
  {
    id: 'prod_009',
    name: 'Proso Millet',
    seller: 'Gangetic Plains Farmers',
    minPrice: 70.00,
    maxPrice: 75.00,
    unit: 'kg',
    rating: 4.7,
    reviews: 800,
    image: {
      src: findImage('prod_009'),
      hint: findImageHint('prod_009'),
    },
    certifications: ['FSSAI Approved'],
    description: 'Proso millet has a significant amount of protein and is rich in amino acids. It has a low glycemic index, which is beneficial for diabetics. It can be used in soups, salads, and as a cereal grain.',
    category: 'Proso Millet (Chena/Barr)',
    subCategory: 'Proso Millet'
  },
  {
    id: 'prod_010',
    name: 'Buckwheat',
    seller: 'Himalayan Agri-Producers',
    minPrice: 120.00,
    maxPrice: 125.00,
    unit: 'kg',
    rating: 4.9,
    reviews: 2200,
    image: {
      src: findImage('prod_010'),
      hint: findImageHint('prod_010'),
    },
    certifications: ['Organic Certified'],
    description: 'Despite its name, buckwheat is not a type of wheat but a fruit seed. It\'s a great source of high-quality protein and rutin, an antioxidant that improves circulation. Used for noodles, pancakes, and porridge.',
    category: 'Buckwheat (Kuttu)',
    subCategory: 'Buckwheat'
  },
  {
    id: 'prod_011',
    name: 'Amaranth',
    seller: 'Deccan Millet Collective',
    minPrice: 110.00,
    maxPrice: 115.00,
    unit: 'kg',
    rating: 4.8,
    reviews: 1900,
    image: {
      src: findImage('prod_011'),
      hint: findImageHint('prod_011'),
    },
    certifications: ['Non-GMO'],
    description: 'Amaranth is a pseudo-cereal packed with protein, fiber, and micronutrients. It has a nutty, earthy flavor and can be popped like popcorn, cooked into porridge, or used as flour.',
    category: 'Amaranth (Rajgira)',
    subCategory: 'Amaranth'
  }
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
  {
    id: 'rev_004',
    author: 'Rajiv B.',
    rating: 5,
    date: '2023-10-01',
    text: 'The white sorghum is top-notch. I use it for making bhakri and it turns out perfect every time.'
  },
  {
    id: 'rev_005',
    author: 'Meena P.',
    rating: 4,
    date: '2023-09-28',
    text: 'Good quality red sorghum. The color is vibrant and the taste is great. Recommended.'
  }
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

    