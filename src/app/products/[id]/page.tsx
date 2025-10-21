
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, Filter, ShoppingCart, Bolt } from 'lucide-react';

import { products as allProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = allProducts.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  // Find all varieties of the same category
  const varieties = allProducts.filter(
    (p) => p.category === product.category
  );

  return (
    <div>
        <header className="p-4 flex items-center">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/products">
                    <svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                    </svg>
                </Link>
            </Button>
            <h1 className="text-lg font-bold flex-grow text-center">{product.category}</h1>
            <Button variant="ghost" size="icon">
                <ShoppingCart />
            </Button>
        </header>
        <main className="px-4 py-6">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Varieties</h2>
                <Button variant="link" className="flex items-center gap-2 text-primary font-semibold">
                    <Filter />
                    <span>Filters</span>
                </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {varieties.map((variety) => (
                    <div key={variety.id} className="bg-card rounded-xl overflow-hidden shadow-md flex flex-col">
                        <Image 
                            alt={variety.name} 
                            className="w-full h-28 object-cover" 
                            src={variety.image.src}
                            width={300}
                            height={200}
                            data-ai-hint={variety.image.hint}
                        />
                        <div className="p-3 flex flex-col flex-grow">
                            <h3 className="font-bold text-base">{variety.name}</h3>
                            <p className="text-xs text-muted-foreground">by {variety.seller}</p>
                            <p className="text-base font-bold text-primary mt-1">₹{variety.minPrice.toFixed(2)}/kg</p>
                            <div className="flex items-center gap-1 text-card-foreground/80 mt-1">
                                <Star className="text-yellow-500 fill-yellow-500" style={{ fontSize: '16px' }} size={16} />
                                <span className="text-xs font-semibold">{variety.rating}</span>
                            </div>
                            <div className="mt-3 flex-grow flex flex-col justify-end">
                                <div className="grid grid-cols-2 gap-2">
                                  <Button variant="default" size="sm">
                                    <Bolt className="mr-2 h-4 w-4" />
                                    Buy Now
                                  </Button>
                                  <Button variant="secondary" size="sm">
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    Add
                                  </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    </div>
  );
}
