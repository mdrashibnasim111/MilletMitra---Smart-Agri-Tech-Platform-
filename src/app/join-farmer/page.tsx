
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Smartphone, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

// Extend Window interface to include recaptchaVerifier
declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: ConfirmationResult;
  }
}

export default function JoinFarmerPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const [cropsGrown, setCropsGrown] = useState('');
  const [location, setLocation] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  // Use a ref for the recaptcha container
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auth || !recaptchaContainerRef.current) return;
    
    // Cleanup previous verifier if it exists
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
    }

    // Set up invisible reCAPTCHA
    window.recaptchaVerifier = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
      'size': 'invisible',
      'callback': (response: any) => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
      }
    });

    return () => {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
      }
    }
  }, [auth]);

  const handleSendOtp = async () => {
    if (!phone) {
      toast({
        variant: 'destructive',
        title: 'Phone Number Required',
        description: 'Please enter your phone number.',
      });
      return;
    }
    if (!window.recaptchaVerifier) {
        toast({
            variant: 'destructive',
            title: 'reCAPTCHA not initialized',
            description: 'Please wait a moment and try again.',
        });
        return;
    }
    
    try {
      const confirmationResult = await signInWithPhoneNumber(auth, `+91${phone}`, window.recaptchaVerifier);
      window.confirmationResult = confirmationResult;
      setOtpSent(true);
      toast({
        title: 'OTP Sent',
        description: 'An OTP has been sent to your phone number.',
      });
    } catch (error: any) {
      console.error("Error sending OTP:", error);
      toast({
        variant: 'destructive',
        title: 'Failed to Send OTP',
        description: error.message,
      });
    }
  };


  const handleVerifyOtpAndRegister = async () => {
    if (!otp || !farmSize || !cropsGrown || !location) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields.',
      });
      return;
    }
    if (!window.confirmationResult) {
        toast({
            variant: 'destructive',
            title: 'Verification Failed',
            description: 'Please request a new OTP.',
        });
        return;
    }

    setIsVerifying(true);
    try {
      const userCredential = await window.confirmationResult.confirm(otp);
      const user = userCredential.user;

      if (user && firestore) {
        const userRef = doc(firestore, 'users', user.uid);
        const profileData = {
          name: `Farmer_${user.uid.substring(0, 5)}`, // Placeholder name
          phone: user.phoneNumber,
          role: 'farmer_shg',
          farmSize: Number(farmSize),
          cropsGrown: cropsGrown.split(',').map((s) => s.trim()),
          address: location,
          createdAt: serverTimestamp(),
        };

        await setDoc(userRef, profileData);

        toast({
          title: 'Registration Successful!',
          description: 'Your farmer profile has been created.',
        });
        router.push('/login'); // Redirect to login to complete the session
      }
    } catch (error: any) {
      console.error('Error creating profile:', error);
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: error.message,
      });
    } finally {
        setIsVerifying(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
      <div id="recaptcha-container" ref={recaptchaContainerRef}></div>
      <div className="flex flex-col">
        <header className="flex items-center p-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/home">
              <ArrowLeft />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="flex-1 text-center text-xl font-bold pr-8">
            Join as Farmer
          </h1>
        </header>
        <main className="flex flex-col gap-6 p-4">
          {!otpSent ? (
            <div className="flex flex-col gap-2">
              <Label className="text-base font-medium" htmlFor="phone">
                Phone Number
              </Label>
               <div className="relative">
                 <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                 <Input
                    id="phone"
                    placeholder="Enter your 10-digit phone number"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-auto p-4 pl-12 text-base"
                  />
               </div>
            </div>
          ) : (
             <div className="flex flex-col gap-2">
              <Label className="text-base font-medium" htmlFor="otp">
                Enter OTP
              </Label>
              <div className="relative">
                 <Shield className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="otp"
                  placeholder="Enter the 6-digit OTP"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="h-auto p-4 pl-12 text-base"
                />
              </div>
            </div>
          )}

          {otpSent && (
            <>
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
            </>
          )}
        </main>
      </div>
      <div className="p-4 pb-8">
        {!otpSent ? (
          <Button
            className="w-full rounded-full py-6 text-center text-base font-bold"
            onClick={handleSendOtp}
          >
            Send OTP
          </Button>
        ) : (
          <Button
            className="w-full rounded-full py-6 text-center text-base font-bold"
            onClick={handleVerifyOtpAndRegister}
            disabled={isVerifying}
          >
            {isVerifying ? 'Verifying...' : 'Verify OTP & Complete Registration'}
          </Button>
        )}
      </div>
    </div>
  );
}
