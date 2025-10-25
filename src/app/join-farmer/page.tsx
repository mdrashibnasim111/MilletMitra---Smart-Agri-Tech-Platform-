
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function JoinFarmerPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const [cropsGrown, setCropsGrown] = useState('');
  const [location, setLocation] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !farmSize || !cropsGrown || !location) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields.',
      });
      return;
    }

    setIsRegistering(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (user && firestore) {
        const userRef = doc(firestore, 'users', user.uid);
        const profileData = {
          name,
          email,
          phone: '', // Phone is not collected in this form
          role: 'farmer_shg',
          farmSize: Number(farmSize),
          cropsGrown: cropsGrown.split(',').map((s) => s.trim()),
          address: location,
          createdAt: serverTimestamp(),
        };

        setDoc(userRef, profileData)
          .then(() => {
            toast({
              title: 'Registration Successful!',
              description: 'Your farmer profile has been created.',
            });
            router.push('/login'); // Redirect to login to complete the session
          })
          .catch((error) => {
            const permissionError = new FirestorePermissionError({
              path: userRef.path,
              operation: 'create',
              requestResourceData: profileData,
            });
            errorEmitter.emit('permission-error', permissionError);
          });
      }
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
         toast({
          variant: 'destructive',
          title: 'Registration Failed',
          description: 'This email is already registered. Please log in.',
        });
      } else {
        toast({
            variant: 'destructive',
            title: 'Registration Failed',
            description: error.message,
        });
      }
      console.error('Error creating profile:', error);
    } finally {
        setIsRegistering(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
      <div className="flex flex-col">
        <header className="flex items-center p-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/home">
              <span className="material-symbols-outlined">arrow_back</span>
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="flex-1 text-center text-xl font-bold pr-8">
            Join as Farmer
          </h1>
        </header>
        <main className="flex flex-col gap-4 p-4">
            <div className="flex flex-col gap-2">
                <Label className="text-base font-medium" htmlFor="name">
                  Full Name
                </Label>
                 <div className="relative">
                   <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">person</span>
                   <Input
                      id="name"
                      placeholder="Enter your full name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-auto p-4 pl-12 text-base"
                    />
                 </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-base font-medium" htmlFor="email">
                Email
              </Label>
               <div className="relative">
                 <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">mail</span>
                 <Input
                    id="email"
                    placeholder="Enter your email address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-auto p-4 pl-12 text-base"
                  />
               </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-base font-medium" htmlFor="password">
                Password
              </Label>
              <div className="relative">
                 <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">key</span>
                <Input
                  id="password"
                  placeholder="Create a password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-auto p-4 pl-12 text-base"
                />
              </div>
            </div>

              <div className="flex flex-col gap-2">
                <Label className="text-base font-medium" htmlFor="farm-size">
                  Farm Size (in acres)
                </Label>
                <Input
                  id="farm-size"
                  placeholder="Enter farm size"
                  type="number"
                  className="h-auto p-4 text-base"
                  value={farmSize}
                  onChange={(e) => setFarmSize(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-base font-medium" htmlFor="crops-grown">
                  Crops Grown
                </Label>
                <Input
                  id="crops-grown"
                  placeholder="e.g., Millets, Corn, Wheat"
                  type="text"
                  className="h-auto p-4 text-base"
                  value={cropsGrown}
                  onChange={(e) => setCropsGrown(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-base font-medium" htmlFor="location">
                  Location
                </Label>
                <Input
                  id="location"
                  placeholder="Enter your farm's location"
                  type="text"
                  className="h-auto p-4 text-base"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
        </main>
      </div>
      <div className="p-4 pb-8">
          <Button
            className="w-full rounded-full py-6 text-center text-base font-bold"
            onClick={handleRegister}
            disabled={isRegistering}
          >
            {isRegistering ? 'Registering...' : 'Complete Registration'}
          </Button>
      </div>
    </div>
  );
}

    