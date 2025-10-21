
import { Footer } from '@/components/layout/footer';

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div className="flex-grow">
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  );
}
