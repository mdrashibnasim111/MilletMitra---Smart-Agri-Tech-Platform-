
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Input } from '@/components/ui/input';
import { Minus, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useShipping } from '@/context/shipping-context';

export default function CheckoutPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { shippingAddress } = useShipping();

  const subtotal = cart.reduce((acc, item) => acc + item.minPrice * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% tax
  const shipping = cart.length > 0 ? 50 : 0; // Flat shipping fee
  const total = subtotal + tax + shipping;

  const formatAddress = (address: typeof shippingAddress) => {
    if (!address?.streetAddress) return "No shipping address selected.";
    return `${address.fullName}, ${address.streetAddress}, ${address.city}, ${address.state} ${address.zip}, ${address.country}`;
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
          <div className="max-w-2xl mx-auto space-y-6">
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
                    <div className="flex justify-between items-center">
                        <CardTitle>Shipping to</CardTitle>
                        <Button variant="link" className="text-primary" asChild>
                            <Link href="/checkout/shipping">Change</Link>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{formatAddress(shippingAddress)}</p>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle>Paying with</CardTitle>
                        <Button variant="link" className="text-primary" asChild>
                            <Link href="#">Change</Link>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-3">
                        <p className="text-muted-foreground">Visa ending in 1234</p>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Promo Code</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="flex gap-2">
                        <Input placeholder="Enter promo code" type="text"/>
                        <Button variant="secondary">Apply</Button>
                    </div>
                </CardContent>
            </Card>
            
            <div className="mt-auto sticky bottom-0 bg-background py-4">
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
