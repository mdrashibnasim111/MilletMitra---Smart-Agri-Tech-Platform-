import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, CheckCircle, Truck } from 'lucide-react';

import { products, reviews as allReviews } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ProductCard } from '@/components/product-card';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  const relatedProducts = products.filter((p) => p.id !== params.id).slice(0, 4);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <Image
            src={product.image.src}
            alt={product.name}
            width={800}
            height={600}
            className="rounded-lg shadow-lg object-cover w-full aspect-[4/3]"
            data-ai-hint={product.image.hint}
          />
        </div>
        <div className="flex flex-col space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
          <p className="text-muted-foreground">Sold by <a href="#" className="text-primary hover:underline">{product.seller}</a></p>
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-primary fill-primary' : 'text-muted-foreground/50'}`} />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">{product.rating} ({product.reviews} reviews)</span>
          </div>
          <Separator />
          <p className="text-lg">{product.description}</p>
          <div className="text-4xl font-bold font-headline text-accent">
          ₹{product.minPrice.toFixed(2)} - ₹{product.maxPrice.toFixed(2)}
            <span className="text-lg font-normal text-muted-foreground"> / {product.unit}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.certifications.map((cert) => (
              <Badge key={cert} variant="secondary" className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-500" />
                {cert}
              </Badge>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button size="lg" className="flex-1">Add to Cart</Button>
            <Button size="lg" variant="outline" className="flex-1">Buy Now</Button>
          </div>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <Truck className="w-8 h-8 text-primary" />
              <div>
                <p className="font-semibold">Standard Delivery</p>
                <p className="text-sm text-muted-foreground">Estimated delivery in 3-5 business days.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="my-12" />

      <div id="reviews">
        <h2 className="text-2xl font-bold font-headline mb-6">Customer Reviews</h2>
        <div className="space-y-6">
          {allReviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-6 flex gap-4">
                <Avatar>
                  <AvatarImage src={`https://picsum.photos/seed/avatar${review.id}/40/40`} />
                  <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold">{review.author}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground/50'}`} />
                    ))}
                  </div>
                  <p className="mt-2 text-muted-foreground">{review.text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Separator className="my-12" />
      
      <div>
        <h2 className="text-2xl font-bold font-headline mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
