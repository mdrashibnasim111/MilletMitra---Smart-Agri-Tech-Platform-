
'use client';

import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';
import { useParams, useRouter, usePathname } from 'next/navigation';

function ProductsHeader() {
    const router = useRouter();
    const params = useParams();
    const pathname = usePathname();
    const product = products.find((p) => p.id === params.id);
    
    const isMainProductsPage = pathname === '/products';
    let title = 'All Products';
    if(product) {
        title = product.category;
    } else if (isMainProductsPage) {
        title = 'All Products';
    } else {
        title = '';
    }


    return (
        <header className="p-4 flex items-center">
            <Button variant="outline" onClick={() => router.back()} className="bg-muted text-foreground hover:bg-muted/80">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>
            {title && <h1 className="text-lg font-bold flex-grow text-center">{title}</h1>}
             <div className="w-10"></div>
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
