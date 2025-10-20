
'use client';

import React, { useState, useRef, ChangeEvent, KeyboardEvent, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function JoinFarmerPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [isOtpSent, setIsOtpSent] = useState(false);

  const [farmSize, setFarmSize] = useState('');
  const [cropsGrown, setCropsGrown] = useState('');
  const [location, setLocation] = useState('');


  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  // Setup reCAPTCHA verifier
  useEffect(() => {
    if (!auth) return;
    // Important: window.recaptchaVerifier must be tied to the window object
    // for it to be accessible by the Firebase SDK.
    (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      'size': 'invisible',
      'callback': (response: any) => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
      }
    });
  }, [auth]);

  const handleSendOtp = async () => {
    if (!auth) {
      toast({ variant: 'destructive', title: 'Authentication service not available.'});
      return;
    }
    if (phoneNumber.length < 10) {
        toast({ variant: 'destructive', title: 'Invalid Phone Number', description: 'Please enter a valid phone number.' });
        return;
    }
    
    try {
      const verifier = (window as any).recaptchaVerifier;
      const result = await signInWithPhoneNumber(auth, `+91${phoneNumber}`, verifier);
      setConfirmationResult(result);
      setIsOtpSent(true);
      toast({ title: 'OTP Sent', description: 'Please check your phone for the verification code.' });
    } catch (error: any) {
      console.error("Error sending OTP:", error);
      toast({ variant: 'destructive', title: 'Failed to Send OTP', description: error.message });
    }
  };

  const handleVerifyOtpAndRegister = async () => {
    if (!confirmationResult) {
      toast({ variant: 'destructive', title: 'OTP Not Sent', description: 'Please send an OTP first.' });
      return;
    }

    const otpString = otp.join('');
    if (otpString.length !== 6) {
      toast({ variant: 'destructive', title: 'Invalid OTP', description: 'Please enter the 6-digit OTP.' });
      return;
    }
    if (!farmSize || !cropsGrown || !location) {
      toast({ variant: 'destructive', title: 'Missing Information', description: 'Please fill out all farm details.' });
      return;
    }

    try {
      const userCredential = await confirmationResult.confirm(otpString);
      const user = userCredential.user;

      if (user && firestore) {
        const userRef = doc(firestore, 'users', user.uid);
        const profileData = {
          name: `Farmer_${user.uid.substring(0, 5)}`, // Placeholder name
          phone: user.phoneNumber,
          role: 'farmer_shg',
          farmSize: Number(farmSize),
          cropsGrown: cropsGrown.split(',').map(s => s.trim()),
          address: location,
          createdAt: serverTimestamp(),
        };

        await setDoc(userRef, profileData);
        
        toast({
          title: "Registration Successful!",
          description: "Your farmer profile has been created.",
        });
        router.push('/login'); // Redirect to login to complete the session

      }
    } catch (error: any) {
      console.error("Error verifying OTP or creating profile:", error);
       if (error.code === 'auth/invalid-verification-code') {
          toast({ variant: 'destructive', title: 'Invalid OTP', description: 'The code you entered is incorrect.' });
      } else {
         toast({ variant: 'destructive', title: 'Registration Failed', description: error.message });
      }
    }
  };


  const handleOtpChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (/[^0-9]/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
      <div id="recaptcha-container"></div>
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
          <div className="flex flex-col gap-2">
            <Label
              className="text-base font-medium"
              htmlFor="phone-number"
            >
              Phone Number
            </Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-muted-foreground">+91</div>
              <Input
                id="phone-number"
                placeholder="Enter your phone number"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="h-auto p-4 pl-10 text-base"
                disabled={isOtpSent}
              />
              <Button
                variant="link"
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-sm font-semibold"
                onClick={handleSendOtp}
                disabled={isOtpSent}
              >
                {isOtpSent ? 'OTP Sent' : 'Send OTP'}
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-base font-medium">Enter OTP</Label>
            <div className="flex gap-2">
              {otp.map((digit, index) => (
                <Input
                  key={index}
                  ref={(el) => (otpInputs.current[index] = el)}
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                  maxLength={1}
                  className="h-auto flex-1 p-4 text-center text-base"
                  disabled={!isOtpSent}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Didn&apos;t receive OTP?
              </p>
              <Button variant="link" className="p-0 text-sm font-semibold" disabled={!isOtpSent}>
                Resend OTP
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label
              className="text-base font-medium"
              htmlFor="farm-size"
            >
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
            <Label
              className="text-base font-medium"
              htmlFor="crops-grown"
            >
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
            <Label
              className="text-base font-medium"
              htmlFor="location"
            >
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
          onClick={handleVerifyOtpAndRegister}
          disabled={!isOtpSent}
        >
          Complete Registration
        </Button>
      </div>
    </div>
  );
}
