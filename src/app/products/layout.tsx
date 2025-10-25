
'use client';

import Link from 'next/link';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/data';
import { useParams, useRouter, usePathname } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';

function ProductsHeader() {
    const router = useRouter();
    const { cart } = useCart();

    return (
        <header className="p-4 flex items-center justify-between">
            <Button variant="outline" onClick={() => router.back()} className="bg-muted text-foreground hover:bg-muted/80">
                <span className="material-symbols-outlined mr-2 h-4 w-4">arrow_back</span>
                Back
            </Button>
             <div className="w-auto flex justify-end items-center gap-2">
                <ThemeToggle />
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/checkout" className="relative">
                        <span className="material-symbols-outlined h-5 w-5">shopping_cart</span>
                        {cart.length > 0 && (
                            <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{cart.reduce((acc, item) => acc + item.quantity, 0)}</Badge>
                        )}
                        <span className="sr-only">Shopping Cart</span>
                    </Link>
                </Button>
             </div>
        </header>
    )
}


export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div className="flex-grow">
        <ProductsHeader />
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  );
}
