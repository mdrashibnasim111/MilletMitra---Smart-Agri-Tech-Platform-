
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Home, MapPin, RadioTower } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useShipping, Address } from '@/context/shipping-context';
import { useToast } from '@/hooks/use-toast';

const savedAddresses: (Address & { id: string; name: string; icon: React.ReactNode })[] = [
    {
        id: 'home',
        name: 'Home',
        fullName: 'John Doe',
        streetAddress: '456 Oak Avenue',
        apartment: '',
        city: 'Springfield',
        state: 'IL',
        zip: '67890',
        country: 'USA',
        icon: <Home className="h-6 w-6"/>
    },
    {
        id: 'work',
        name: 'Work',
        fullName: 'John Doe',
        streetAddress: '789 Pine Lane',
        apartment: '',
        city: 'Metropolis',
        state: 'NY',
        zip: '10112',
        country: 'USA',
        icon: <RadioTower className="h-6 w-6"/>
    }
]

export default function ShippingAddressPage() {
    const router = useRouter();
    const { shippingAddress, setShippingAddress } = useShipping();
    const { toast } = useToast();

    const [selectedAddressId, setSelectedAddressId] = useState(shippingAddress?.id || 'home');
    
    const [newAddress, setNewAddress] = useState<Omit<Address, 'id' | 'name'>>({
        fullName: '',
        streetAddress: '',
        apartment: '',
        city: '',
        state: '',
        zip: '',
        country: 'USA',
    });
    const [saveAddress, setSaveAddress] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setNewAddress(prev => ({ ...prev, [id]: value }));
    };

    const handleUpdateAddress = () => {
        // If a new address is being entered, validate it
        if(newAddress.fullName && newAddress.streetAddress && newAddress.city && newAddress.state && newAddress.zip) {
             const addressToSave: Address = {
                ...newAddress,
                id: saveAddress ? `new_${Date.now()}` : undefined,
                name: saveAddress ? 'New Saved Address' : undefined,
             };
             setShippingAddress(addressToSave);
             toast({ title: "Shipping address updated!" });
             router.push('/checkout');
             return;
        }

        // If a saved address is selected
        const selected = savedAddresses.find(addr => addr.id === selectedAddressId);
        if (selected) {
            setShippingAddress(selected);
            toast({ title: "Shipping address updated!" });
            router.push('/checkout');
        } else if (!newAddress.fullName) {
             toast({ variant: 'destructive', title: "No address selected", description: "Please select a saved address or enter a new one." });
        } else {
             toast({ variant: 'destructive', title: "Incomplete Address", description: "Please fill all required fields for the new address." });
        }
    };

    const currentAddress = savedAddresses.find(a => a.id === shippingAddress?.id) || shippingAddress;
    const currentAddressString = currentAddress ? `${currentAddress.streetAddress}, ${currentAddress.city}, ${currentAddress.state} ${currentAddress.zip}` : "No address set";
    const currentAddressName = currentAddress?.fullName || "John Doe";


    return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <span className="material-symbols-outlined">arrow_back</span>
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
                                <p className="font-medium">{currentAddressName}</p>
                                <p className="text-sm text-muted-foreground">{currentAddressString}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <h2 className="text-lg font-bold">Your Saved Addresses</h2>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={selectedAddressId} onValueChange={setSelectedAddressId} className="space-y-4">
                             {savedAddresses.map((addr) => (
                                <Label key={addr.id} htmlFor={addr.id} className={`flex items-center gap-4 p-4 rounded-lg border min-h-[72px] cursor-pointer hover:border-primary ${selectedAddressId === addr.id ? 'border-primary' : ''}`}>
                                    <div className={`flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12 text-primary`}>
                                        {addr.icon}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{addr.name}</p>
                                        <p className="text-sm text-muted-foreground">{`${addr.streetAddress}, ${addr.city}, ${addr.state}`}</p>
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
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input id="fullName" placeholder="John Doe" value={newAddress.fullName} onChange={handleInputChange} />
                        </div>
                        <div>
                            <Label htmlFor="streetAddress">Street Address</Label>
                            <Input id="streetAddress" placeholder="123 Main St" value={newAddress.streetAddress} onChange={handleInputChange} />
                        </div>
                        <div>
                            <Label htmlFor="apartment">Apartment, Suite, etc. (optional)</Label>
                            <Input id="apartment" placeholder="Apt #101" value={newAddress.apartment} onChange={handleInputChange} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="city">City</Label>
                                <Input id="city" placeholder="Anytown" value={newAddress.city} onChange={handleInputChange} />
                            </div>
                            <div>
                                <Label htmlFor="state">State/Province</Label>
                                <Input id="state" placeholder="CA" value={newAddress.state} onChange={handleInputChange} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="zip">Zip/Postal Code</Label>
                                <Input id="zip" placeholder="12345" value={newAddress.zip} onChange={handleInputChange} />
                            </div>
                            <div>
                                <Label htmlFor="country">Country</Label>
                                <Input id="country" placeholder="USA" value={newAddress.country} onChange={handleInputChange} />
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="save-address" checked={saveAddress} onCheckedChange={(checked) => setSaveAddress(checked as boolean)} />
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
                    <Button className="w-full h-14 text-base" onClick={handleUpdateAddress}>Update Shipping Address</Button>
                    <Button variant="ghost" className="w-full h-14 text-base" onClick={() => router.back()}>Cancel</Button>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    