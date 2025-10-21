
'use client';

import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';

function ProductsHeader() {
    const router = useRouter();
    const params = useParams();
    const product = products.find((p) => p.id === params.id);

    return (
        <header className="p-4 flex items-center">
            <Button variant="outline" onClick={() => router.back()} className="bg-muted text-foreground hover:bg-muted/80">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>
            {product && <h1 className="text-lg font-bold flex-grow text-center">{product.category}</h1>}
             <div className="w-10"></div>
        </header>
    )
}


export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  // Only show header on detail pages
  const showHeader = !!params.id;

  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div className="flex-grow">
        {showHeader && <ProductsHeader />}
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  );
}
