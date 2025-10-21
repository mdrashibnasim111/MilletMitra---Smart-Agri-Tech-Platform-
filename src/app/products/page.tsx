
'use client';

import Image from 'next/image';
import { products, Product } from '@/lib/data';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Star, ShoppingCart } from 'lucide-react';
import { useMemo, useState } from 'react';

// Group products by category
const productCategories = products.reduce((acc, product) => {
  const { category } = product;
  if (!acc[category]) {
    acc[category] = [];
  }
  acc[category].push(product);
  return acc;
}, {} as Record<string, Product[]>);


function ProductShowcaseCard({ product }: { product: Product }) {
  return (
    <div className="bg-white dark:bg-background-dark/50 rounded-xl overflow-hidden shadow-md">
      <Image
        alt={product.name}
        className="w-full h-40 object-cover"
        src={product.image.src}
        width={400}
        height={225}
        data-ai-hint={product.image.hint}
      />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg text-background-dark dark:text-background-light">{product.name}</h3>
            <p className="text-lg font-bold text-primary mt-1">₹{product.price.toFixed(2)}/kg</p>
          </div>
          <div className="flex items-center gap-1 text-background-dark/80 dark:text-background-light/80">
            <Star className="text-yellow-500 fill-yellow-500" size={20} />
            <span className="text-sm font-semibold">{product.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-background-dark/60 dark:text-background-light/60 mt-2 text-sm">
          <ShoppingCart size={16} />
          <span>{product.reviews > 1000 ? `${(product.reviews / 1000).toFixed(1)}k` : product.reviews}+ purchased</span>
        </div>
        <p className="text-sm text-background-dark/80 dark:text-background-light/80 mt-3">{product.description}</p>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = useMemo(() => {
    let categories = productCategories;

    if (selectedCategory !== 'all') {
      categories = { [selectedCategory]: categories[selectedCategory] || [] };
    }

    if (!searchTerm) {
      return categories;
    }

    const lowercasedFilter = searchTerm.toLowerCase();
    const filtered: Record<string, Product[]> = {};

    for (const category in categories) {
      const filteredProducts = categories[category].filter(product =>
        product.name.toLowerCase().includes(lowercasedFilter) ||
        product.description.toLowerCase().includes(lowercasedFilter)
      );
      if (filteredProducts.length > 0) {
        filtered[category] = filteredProducts;
      }
    }

    return filtered;
  }, [searchTerm, selectedCategory]);

  return (
    <main className="px-4 py-6">
      <div className="mb-6 flex gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-background-dark/50 dark:text-background-light/50" />
          <Input
            className="w-full bg-white dark:bg-background-dark/50 border border-background-dark/20 dark:border-background-light/20 text-background-dark dark:text-background-light rounded-lg py-3 pl-10 pr-4 h-auto leading-tight focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder="Search for millets..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full appearance-none bg-white dark:bg-background-dark/50 border border-background-dark/20 dark:border-background-light/20 text-background-dark dark:text-background-light rounded-lg py-3 px-4 h-auto leading-tight focus:outline-none focus:ring-2 focus:ring-primary/50">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {Object.keys(productCategories).map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-8">
        {Object.entries(filteredCategories).map(([category, products]) => (
          <div key={category}>
            <h2 className="text-2xl font-bold text-background-dark dark:text-background-light mb-4">{category}</h2>
            <div className="space-y-6">
              {products.map(product => (
                <ProductShowcaseCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
