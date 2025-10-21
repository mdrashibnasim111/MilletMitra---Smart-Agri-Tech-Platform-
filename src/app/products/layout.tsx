
'use client';

import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

function ProductsHeader() {
    const router = useRouter();
    return (
        <header className="p-4 flex items-center">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft/>
                <span className="sr-only">Back</span>
            </Button>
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
