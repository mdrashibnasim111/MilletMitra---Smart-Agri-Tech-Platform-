
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div className="flex-grow">
        <header className="p-4 flex items-center">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/home">
              <ArrowLeft />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="text-lg font-bold text-background-dark dark:text-background-light flex-grow text-center pr-10">Millet Showcase</h1>
        </header>
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  );
}
