

'use client';

import Image from 'next/image';
import { notFound, useParams, useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

import { products as allProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';

function ProductVarieties({ category }: { category: string }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useUser();

  const varieties = allProducts.filter((p) => p.category === category);

  const handleAddToCart = (variety: typeof allProducts[0]) => {
    if (!user) {
        toast({
            title: "Please sign in",
            description: "You need to be logged in to add items to your cart.",
            action: <Button onClick={() => router.push('/login')}>Sign In</Button>
        });
        return;
    }
    addToCart(variety);
    toast({
        title: "Added to cart",
        description: `${variety.name} has been added to your cart.`,
    });
  }

  const handleBuyNow = (variety: typeof allProducts[0]) => {
    if (!user) {
        toast({
            title: "Please sign in",
            description: "You need to be logged in to buy products.",
            action: <Button onClick={() => router.push('/login')}>Sign In</Button>
        });
        return;
    }
    addToCart(variety);
    router.push('/checkout');
  }

  return (
    <main className="px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Varieties</h2>
        <Button variant="link" className="flex items-center gap-2 text-primary font-semibold">
          <span className="material-symbols-outlined">filter_list</span>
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
                  <Button variant="default" size="sm" onClick={() => handleBuyNow(variety)}>
                    Buy Now
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => handleAddToCart(variety)}>
                    <span className="material-symbols-outlined mr-2 h-4 w-4">add_shopping_cart</span>
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}


export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = allProducts.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return <ProductVarieties category={product.category} />;
}
