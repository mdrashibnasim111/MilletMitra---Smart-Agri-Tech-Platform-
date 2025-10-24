
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Edit, Ticket, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useShipping } from '@/context/shipping-context';
import { Skeleton } from '@/components/ui/skeleton';

function VisaIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg aria-labelledby="pi-visa" role="img" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" {...props}>
            <title id="pi-visa">Visa</title>
            <path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="hsl(var(--accent))" fillOpacity="0.2"></path>
            <path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" fill="#fff"></path>
            <path d="M28.8 10.1c-.1-.1-.3-.1-.5 0-.2.1-.4.2-.6.4-.2.2-.3.4-.3.6 0 .2.1.4.3.5.2.2.4.3.6.3.2 0 .4-.1.5-.2.2-.1.3-.3.4-.5.1-.2.1-.4.1-.6 0-.2-.1-.4-.2-.5zm-14.3-.4c.3-.4.7-.6 1.2-.6.8 0 1.4.2 1.9.7.5.5.7 1.1.7 1.8 0 .4-.1.8-.3 1.1-.2.3-.5.6-.9.8-.4.2-.8.3-1.3.3-.4 0-.8-.1-1.1-.2-.3-.1-.6-.3-.8-.5l-.3 1.8h-1.1L14.1 8h1.4l.3 1.7zM25.9 8h-1.1L23.4 16h1.1l.5-1.7h1.6l.3 1.7h1.1l-1.2-8zm-1.1 5.4l.5-2.2.5 2.2h-1zM20.6 8h1.1l-1.2 8h-1.1l1.2-8zM16.4 11.8c.2-.2.5-.3.9-.3.3 0 .6.1.8.3.2.2.3.4.3.7 0 .3-.1.5-.3.7-.2.2-.5.3-.8.3-.3 0-.6-.1-.8-.3-.2-.2-.3-.5-.3-.7 0-.3.1-.5.3-.7zM32.2 8h-1.1l-1.3 5.4-1.4-5.4h-1.2l2 8h.9l2-8z" fill="hsl(var(--foreground))"></path>
        </svg>
    )
}

function CheckoutLoading() {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <Skeleton className="w-16 h-16 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-8 w-24" />
              </div>
              <Skeleton className="h-5 w-16" />
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Shipping to</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-5 w-full mb-3" />
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    </div>
  )
}


export default function CheckoutPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, isCartLoading } = useCart();
  const { shippingAddress, isShippingLoading } = useShipping();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const subtotal = cart.reduce((acc, item) => acc + item.minPrice * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% tax
  const shipping = cart.length > 0 ? 50 : 0; // Flat shipping fee
  const total = subtotal + tax + shipping;

  const formatAddress = (address: typeof shippingAddress) => {
    if (!address?.streetAddress) return "No shipping address selected.";
    return `${address.fullName}, ${address.streetAddress}, ${address.city}, ${address.state} ${address.zip}, ${address.country}`;
  }

  if (!isClient || isCartLoading || isShippingLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container mx-auto py-8 md:py-12">
           <h1 className="text-3xl font-bold font-headline mb-8 text-center">Checkout</h1>
           <CheckoutLoading />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto py-8 md:py-12">
        <h1 className="text-3xl font-bold font-headline mb-8 text-center">Checkout</h1>
        {cart.length === 0 ? (
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Your cart is empty.</p>
            <Button asChild>
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-4">
             <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {cart.map((item) => (
                        <div key={item.id} className="flex items-start gap-4">
                            <Image
                                src={item.image.src}
                                alt={item.name}
                                width={64}
                                height={64}
                                className="rounded-lg object-cover aspect-square"
                            />
                            <div className="flex-1 space-y-2">
                                <p className="font-medium leading-normal">{item.name}</p>
                                <div className="flex items-center gap-3">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                    <div className="flex items-baseline">
                                      <span className="font-bold text-lg w-4 text-center">{item.quantity}</span>
                                      <span className="text-sm text-muted-foreground ml-1">{item.unit}</span>
                                    </div>
                                    <Button variant="default" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-lg">₹{(item.minPrice * item.quantity).toFixed(2)}</p>
                                <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => removeFromCart(item.id)}>
                                    Remove
                                </Button>
                            </div>
                        </div>
                        ))}
                    </div>
                     <Separator className="my-4"/>
                     <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Tax (5%)</span>
                            <span className="font-medium">₹{tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Shipping</span>
                            <span className="font-medium">₹{shipping.toFixed(2)}</span>
                        </div>
                    </div>
                    <Separator className="my-4"/>
                    <div className="flex justify-between">
                        <p className="font-bold text-lg">Total</p>
                        <p className="font-bold text-lg">₹{total.toFixed(2)}</p>
                    </div>
                     <div className="mt-4 text-right">
                        <Button variant="outline" onClick={clearCart}>
                            Clear Cart
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Shipping to</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-3">{formatAddress(shippingAddress)}</p>
                    <Button variant="secondary" className="w-full" asChild>
                         <Link href="/checkout/shipping">
                            <Edit className="mr-2 h-4 w-4" />
                            Change Shipping Address
                        </Link>
                    </Button>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Paying with</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-3 mb-3">
                        <VisaIcon className="w-8 h-8" />
                        <p className="text-muted-foreground">Visa ending in 1234</p>
                    </div>
                    <Button variant="secondary" className="w-full" asChild>
                        <Link href="/checkout/payment">
                            <Edit className="mr-2 h-4 w-4" />
                            Change Payment
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            
            <Button variant="outline" className="w-full justify-between h-auto p-4 items-center">
                <div className="flex items-center gap-3 text-accent">
                    <Ticket className="h-6 w-6"/>
                    <span className="font-bold text-lg">Enter Promo Code</span>
                </div>
                 <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Button>
            
            <div className="mt-auto sticky bottom-0 bg-background/90 backdrop-blur-sm py-4">
                <Button className="w-full h-12 text-lg font-bold">
                    Confirm & Pay
                </Button>
            </div>
          </div>
        )}
      </main>
      {cart.length > 0 && <div className="h-24 md:hidden" />}
      <Footer />
    </div>
  );
}
