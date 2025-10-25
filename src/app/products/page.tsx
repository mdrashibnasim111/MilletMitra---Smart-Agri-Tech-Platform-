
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
import { Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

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
    <div className="bg-card rounded-xl overflow-hidden shadow-md">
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
            <h3 className="font-bold text-lg text-card-foreground">{product.name}</h3>
            <p className="text-lg font-bold text-primary mt-1">
                ₹{product.minPrice.toFixed(2)} - ₹{product.maxPrice.toFixed(2)}/{product.unit}
            </p>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Star className="text-yellow-500 fill-yellow-500" size={20} />
            <span className="text-sm font-semibold">{product.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground mt-2 text-sm">
          <span className="material-symbols-outlined text-base">shopping_cart</span>
          <span>{product.reviews > 1000 ? `${(product.reviews / 1000).toFixed(1)}k` : product.reviews}+ purchased</span>
        </div>
        <p className="text-sm text-muted-foreground mt-3">{product.description}</p>
        <Button asChild className="w-full mt-4">
            <Link href={`/products/${product.id}`}>Explore</Link>
        </Button>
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
        product.description.toLowerCase().includes(lowercasedFilter) ||
        product.category.toLowerCase().includes(lowercasedFilter)
      );
      if (filteredProducts.length > 0) {
        filtered[category] = filteredProducts;
      }
    }

    return filtered;
  }, [searchTerm, selectedCategory]);

  return (
    <main className="px-4 py-6">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold">Explore Millets</h1>
      </div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative w-full sm:w-3/5">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">search</span>
          <Input
            className="w-full bg-card border border-border text-card-foreground rounded-lg py-3 pl-10 pr-4 h-auto leading-tight focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder="Search for millets (e.g., Bajra, Ragi)..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative w-full sm:w-2/5">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full appearance-none bg-card border border-border text-card-foreground rounded-lg py-3 px-4 h-auto leading-tight focus:outline-none focus:ring-2 focus:ring-primary/50">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {Object.keys(productCategories).map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-8">
        {Object.entries(filteredCategories).length > 0 ? (
          Object.entries(filteredCategories).map(([category, products]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-foreground mb-4">{category}</h2>
              <div className="space-y-6">
                {products.map(product => (
                  <ProductShowcaseCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted-foreground">No products found.</p>
        )}
      </div>
    </main>
  );
}
