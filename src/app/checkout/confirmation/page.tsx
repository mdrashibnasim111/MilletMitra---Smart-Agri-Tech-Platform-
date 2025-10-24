
'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { useEffect, useState } from 'react';

// Mock data, in a real app this would come from an order API
const mockOrder = {
  orderNumber: '#123456789',
  estimatedDelivery: 'August 12-15, 2024',
  items: [
    {
      id: 'prod_002',
      name: 'Premium Organic Seeds',
      quantity: 2,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLeYgXEjn_XXyr8jr3Z6ZvFuCmG0dFdbZmCeKbeBAwehdh1cDWsS9bTszpHO5EghHXGoD5pxF6nkLwY0C8ZOXdDjd0vY2gN2dsGzuvbtGkJtbDqu7IfeTUiQfF3-T3IIifD8AgbtTzsXLIQnOrFcd3Lz3BB-QOfFMlUoV2gaSv1MOl5Z5Zr-NVvASUVP63JPnACc4KN800YPIYdLUr94waub9m0ICAnQB9xrP4EOIGLIu1iHFhir6U5jSwNyNC96vtjhgAWsdIIgk',
    },
    {
      id: 'prod_007',
      name: 'Eco-Friendly Fertilizer',
      quantity: 1,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHJgGFWNwhrYBx2IqhR4wUFfIQ_rhZ1nXIswt0DiQ0KKMYABF4yH3GtILa6ldlPOZHnxU0lmjLKAx5-vbQFkahXT0zhnLCxv-Xsdm9bKIzkTOH_0UrBwmg1t9ERj7Ba8TcKc75GDa20jMt-qLQQdS0kpUVddCwbatKHnEfpR700NW-l3wZPPcvVxIYlbTecWH-PDdGpp4mUbKp-LKfjb6ZZMpFyRb4e7yQurBndX5hhcnoOr5BeyLA0kOifAodK_LdEeXk72ltbuQ',
    },
  ],
};


export default function ConfirmationPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.push('/home')}>
          <ArrowLeft />
        </Button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">Confirmation</h1>
      </header>

      <main className="flex-grow flex flex-col">
        <div className="flex-grow flex flex-col items-center justify-center p-4 text-center">
            <div className="bg-primary rounded-full p-4 inline-block mb-4">
                <Check className="text-white h-12 w-12" />
            </div>
            <h1 className="text-3xl font-bold font-headline pb-3">Thank you for your order!</h1>
            <p className="text-muted-foreground max-w-sm">Your payment was successful and your order is being processed.</p>
        </div>

        <div className="p-4 space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                    <p className="text-muted-foreground text-sm">Order Number:</p>
                    <p className="font-semibold text-sm">{mockOrder.orderNumber}</p>
                </div>
            </div>
             <div className="bg-secondary/20 rounded-lg p-4">
                <div className="flex justify-between items-center">
                    <p className="text-secondary-foreground text-sm">Estimated Delivery:</p>
                    <p className="text-secondary-foreground font-semibold text-sm">{mockOrder.estimatedDelivery}</p>
                </div>
            </div>
        </div>

        <div className="p-4">
            <h3 className="font-bold text-lg mb-2">Your Order</h3>
            <div className="bg-muted/50 rounded-lg divide-y divide-border">
                {mockOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center p-4">
                        <Image
                            src={item.image}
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
