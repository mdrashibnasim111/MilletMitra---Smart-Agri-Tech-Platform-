
import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { products as productsType } from '@/lib/data';

type ProductCardProps = {
  product: typeof productsType[0];
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Card className={cn("overflow-hidden transition-all hover:shadow-lg", className)}>
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} aria-label={product.name}>
          <div className="aspect-[3/2] overflow-hidden">
            <Image
              src={product.image.src}
              alt={product.name}
              width={600}
              height={400}
              className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:scale-105"
              data-ai-hint={product.image.hint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-lg font-headline leading-tight mb-1">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">{product.seller}</CardDescription>
        <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-bold text-base">{product.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div className="text-xl font-bold font-headline text-accent">
        ₹{product.minPrice.toFixed(2)} - ₹{product.maxPrice.toFixed(2)}
          <span className="text-sm font-normal text-muted-foreground">/{product.unit}</span>
        </div>
        <Button asChild size="sm">
          <Link href={`/products/${product.id}`}>View</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

    