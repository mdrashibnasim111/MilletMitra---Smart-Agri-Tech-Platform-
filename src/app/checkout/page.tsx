
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart, CartItem } from '@/context/cart-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Edit, Ticket, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useShipping } from '@/context/shipping-context';
import { usePayment } from '@/context/payment-context';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';

function UpiIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="18"
            viewBox="0 0 48 18"
            fill="none"
            {...props}
        >
            <path
                d="M3.504 11.232v-4.5h2.208v4.5h-2.208ZM0 17.688V.191h5.712v2.232H2.208V7.2h2.88v2.256h-2.88v6.024H5.76v2.208H0Z"
                fill="currentColor"
            />
            <path
                d="M14.93 17.688v-2.208l-2.616-2.688 2.616-2.76v-2.76L10.298 12v5.688h4.632Zm-4.632-7.92v-5.64h4.632v2.208l2.616 2.688-2.616 2.76v.684H7.682v-.024h2.616Z"
                fill="url(#pi_upi_gradient)"
            />
            <path
                d="M21.05 17.688V.191h5.688v15.288h2.208v2.208h-7.896Z"
                fill="currentColor"
            />
            <path
                d="M48 .191H30.434v17.52h2.208V2.423H48V.191Z"
                fill="currentColor"
            />
            <defs>
                <linearGradient
                    id="pi_upi_gradient"
                    x1="12.602"
                    x2="12.602"
                    y1="4.127"
                    y2="15.023"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="#F5A623" />
                    <stop offset=".51" stopColor="#F7931E" />
                    <stop offset="1" stopColor="#FF7742" />
                </linearGradient>
            </defs>
        </svg>
    )
}

function PaymentMethodDisplay({ method }: { method: string }) {
    const paymentMethods: { [key: string]: { icon: React.ReactNode, label: string } } = {
        card: { icon: <span className="material-symbols-outlined w-8 h-8 text-primary">credit_card</span>, label: "Visa ending in 1234" },
        cod: { icon: <span className="material-symbols-outlined w-8 h-8 text-primary">payments</span>, label: "Cash on Delivery" },
        upi: { icon: <UpiIcon className="h-8 w-8 text-primary" />, label: "UPI" },
        wallet: { icon: <span className="material-symbols-outlined w-8 h-8 text-primary">account_balance_wallet</span>, label: "Digital Wallet" },
    }
    const selected = paymentMethods[method] || paymentMethods.card;

    return (
        <div className="flex items-center gap-3 mb-3">
            {selected.icon}
            <p className="text-muted-foreground">{selected.label}</p>
        </div>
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
  const { paymentMethod, isPaymentLoading } = usePayment();
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleConfirmAndPay = () => {
    if (typeof window !== 'undefined') {
      const orderDetails = {
        items: cart,
        orderNumber: `#${Math.floor(Math.random() * 1000000000)}`,
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) + '-' + new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { day: 'numeric', year: 'numeric' }),
      };
      localStorage.setItem('lastOrder', JSON.stringify(orderDetails));
    }
    
    clearCart();
    router.push('/checkout/confirmation');
  };

  const subtotal = cart.reduce((acc, item) => acc + item.minPrice * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% tax
  const shipping = cart.length > 0 ? 50 : 0; // Flat shipping fee
  const total = subtotal + tax + shipping;

  const formatAddress = (address: typeof shippingAddress) => {
    if (!address?.streetAddress) return "No shipping address selected.";
    return `${address.fullName}, ${address.streetAddress}, ${address.city}, ${address.state} ${address.zip}, ${address.country}`;
  }

  if (!isClient || isCartLoading || isShippingLoading || isPaymentLoading) {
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
                    <PaymentMethodDisplay method={paymentMethod} />
                    <Button variant="secondary" className="w-full" asChild>
                        <Link href="/checkout/payment">
                            <Edit className="mr-2 h-4 w-4" />
                            Change Payment
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            
            <Button variant="outline" className="w-full justify-between h-auto p-4 items-center">
                <div className="flex items-center gap-3">
                    <Ticket className="h-6 w-6 text-accent"/>
                    <span className="font-bold text-lg">Enter Promo Code</span>
                </div>
                 <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Button>
            
            <div className="mt-auto sticky bottom-0 bg-background/90 backdrop-blur-sm py-4">
                <Button className="w-full h-12 text-lg font-bold" onClick={handleConfirmAndPay}>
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

    

    