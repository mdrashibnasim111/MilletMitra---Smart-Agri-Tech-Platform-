
'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CartItem } from '@/context/cart-context';
import { useEffect, useState } from 'react';

type OrderDetails = {
    orderNumber: string;
    estimatedDelivery: string;
    items: CartItem[];
}

export default function ConfirmationPage() {
  const router = useRouter();
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This code runs only on the client
    const savedOrder = localStorage.getItem('lastOrder');
    if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
         <div className="flex flex-col min-h-screen items-center justify-center">
            <p>Loading order details...</p>
        </div>
    );
  }

  if (!order) {
    return (
        <div className="flex flex-col min-h-screen items-center justify-center">
            <p className="text-red-500">Could not find order details.</p>
             <Button onClick={() => router.push('/home')} className="mt-4">Go Home</Button>
        </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.push('/home')}>
          <span className="material-symbols-outlined">arrow_back</span>
        </Button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">Confirmation</h1>
      </header>

      <main className="flex-grow flex flex-col">
        <div className="flex-grow flex flex-col items-center justify-center p-4 text-center">
            <div className="bg-primary rounded-full p-4 inline-block mb-4">
                <span className="material-symbols-outlined text-white text-5xl">check</span>
            </div>
            <h1 className="text-3xl font-bold font-headline pb-3">Thank you for your order!</h1>
            <p className="text-muted-foreground max-w-sm">Your payment was successful and your order is being processed.</p>
        </div>

        <div className="p-4 space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                    <p className="text-muted-foreground text-sm">Order Number:</p>
                    <p className="font-semibold text-sm">{order.orderNumber}</p>
                </div>
            </div>
             <div className="bg-secondary/20 rounded-lg p-4">
                <div className="flex justify-between items-center">
                    <p className="text-secondary-foreground text-sm">Estimated Delivery:</p>
                    <p className="text-secondary-foreground font-semibold text-sm">{order.estimatedDelivery}</p>
                </div>
            </div>
        </div>

        <div className="p-4">
            <h3 className="font-bold text-lg mb-2">Your Order</h3>
            <div className="bg-muted/50 rounded-lg divide-y divide-border">
                {order.items.map((item) => (
                    <div key={item.id} className="flex items-center p-4">
                        <Image
                            src={item.image.src}
                            alt={item.name}
                            width={64}
                            height={64}
                            className="w-16 h-16 bg-center bg-no-repeat bg-cover rounded-md"
                        />
                        <div className="ml-4 flex-1">
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-muted-foreground text-sm">Qty: {item.quantity}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="px-4 py-2">
            <p className="text-muted-foreground text-xs text-center">A confirmation email with your order details has been sent to your registered email address.</p>
        </div>

        <div className="p-4 space-y-3 sticky bottom-0 bg-background/90 backdrop-blur-sm">
            <Button className="w-full h-12">Track Order</Button>
            <Button variant="outline" className="w-full h-12" asChild>
                <Link href="/products">Continue Shopping</Link>
            </Button>
        </div>
      </main>
    </div>
  );
}

    