
'use client';

import Link from 'next/link';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';

function ProductsHeader() {
    const router = useRouter();
    const { cart } = useCart();
    const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center px-4">
                <div className="flex-1">
                    <Button variant="ghost" size="icon" onClick={() => router.back()}>
                        <span className="material-symbols-outlined">arrow_back</span>
                        <span className="sr-only">Back</span>
                    </Button>
                </div>
                <div className="flex items-center justify-end gap-2">
                    <ThemeToggle />
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/checkout" className="relative">
                            <span className="material-symbols-outlined h-5 w-5">shopping_cart</span>
                            {cartItemCount > 0 && (
                                <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center rounded-full p-0 text-xs">
                                    {cartItemCount}
                                </Badge>
                            )}
                            <span className="sr-only">Shopping Cart</span>
                        </Link>
                    </Button>
                </div>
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
