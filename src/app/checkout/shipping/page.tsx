
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Home, MapPin, Plus, Radio, RadioTower, CheckCircle2, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';


const savedAddresses = [
    {
        id: 'home',
        name: 'Home',
        address: '456 Oak Avenue, Springfield, USA 67890',
        icon: <Home className="h-6 w-6"/>
    },
    {
        id: 'work',
        name: 'Work',
        address: '789 Pine Lane, Metropolis, USA 10112',
        icon: <RadioTower className="h-6 w-6"/>
    }
]

export default function ShippingAddressPage() {
    const router = useRouter();
    const [selectedAddress, setSelectedAddress] = useState('home');

    return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft />
                </Button>
                <h1 className="text-xl font-bold text-center flex-1 pr-10">Change Shipping Address</h1>
            </div>

            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <h2 className="text-lg font-bold">Current Shipping Address</h2>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                            <div className="flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12 text-primary">
                                <MapPin />
                            </div>
                            <div>
                                <p className="font-medium">John Doe</p>
                                <p className="text-sm text-muted-foreground">123 Main St, Anytown, USA 12345</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <h2 className="text-lg font-bold">Your Saved Addresses</h2>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress} className="space-y-4">
                             {savedAddresses.map((addr) => (
                                <Label key={addr.id} htmlFor={addr.id} className={`flex items-center gap-4 p-4 rounded-lg border min-h-[72px] cursor-pointer hover:border-primary ${selectedAddress === addr.id ? 'border-primary' : ''}`}>
                                    <div className={`flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12 text-primary`}>
                                        {addr.icon}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{addr.name}</p>
                                        <p className="text-sm text-muted-foreground">{addr.address}</p>
                                    </div>
                                    <RadioGroupItem value={addr.id} id={addr.id} className="h-5 w-5"/>
                                </Label>
                             ))}
                        </RadioGroup>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <h2 className="text-lg font-bold">Enter New Shipping Address</h2>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor="full-name">Full Name</Label>
                            <Input id="full-name" placeholder="John Doe" />
                        </div>
                        <div>
                            <Label htmlFor="street-address">Street Address</Label>
                            <Input id="street-address" placeholder="123 Main St" />
                        </div>
                        <div>
                            <Label htmlFor="apartment">Apartment, Suite, etc. (optional)</Label>
                            <Input id="apartment" placeholder="Apt #101" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="city">City</Label>
                                <Input id="city" placeholder="Anytown" />
                            </div>
                            <div>
                                <Label htmlFor="state">State/Province</Label>
                                <Input id="state" placeholder="CA" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="zip">Zip/Postal Code</Label>
                                <Input id="zip" placeholder="12345" />
                            </div>
                            <div>
                                <Label htmlFor="country">Country</Label>
                                <Input id="country" placeholder="USA" />
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="save-address" />
                            <label
                                htmlFor="save-address"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                Save this address for future use
                            </label>
                        </div>
                    </CardContent>
                </Card>

                 <div className="sticky bottom-0 bg-background/80 dark:bg-background/80 backdrop-blur-sm py-4 space-y-2">
                    <Button className="w-full h-14 text-base">Update Shipping Address</Button>
                    <Button variant="ghost" className="w-full h-14 text-base" onClick={() => router.back()}>Cancel</Button>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
