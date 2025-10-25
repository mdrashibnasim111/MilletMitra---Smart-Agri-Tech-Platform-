
'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, UserCredential } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

export default function JoinFarmerPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const [cropsGrown, setCropsGrown] = useState('');
  const [location, setLocation] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [otpSent, setOtpSent] = useState(false);

  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  const generateRecaptcha = () => {
    if (auth && recaptchaContainerRef.current) {
        recaptchaContainerRef.current.innerHTML = '';
        return new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
            'size': 'invisible',
            'callback': () => {},
        });
    }
    return null;
  }

  const handleSendOtp = async () => {
    if (!phone || !isValidPhoneNumber(phone)) {
        toast({
            variant: "destructive",
            title: "Invalid Phone Number",
            description: "Please enter a valid phone number.",
        });
        return;
    }

    setIsRegistering(true);
    try {
        const recaptchaVerifier = generateRecaptcha();
        if (recaptchaVerifier && auth) {
            const confirmation = await signInWithPhoneNumber(auth, phone, recaptchaVerifier);
            setConfirmationResult(confirmation);
            setOtpSent(true);
            toast({
                title: "OTP Sent!",
                description: "Please check your phone for the verification code.",
            });
        }
    } catch (error: any) {
        console.error("Error sending OTP:", error);
        toast({
            variant: "destructive",
            title: "Failed to send OTP",
            description: error.message,
        });
    } finally {
        setIsRegistering(false);
    }
  };

  const createProfile = (user: any, additionalData: object = {}) => {
      if (!firestore) return;
      const userRef = doc(firestore, 'users', user.uid);
      const profileData = {
          name,
          email: '', // Email is not collected
          phone: user.phoneNumber || phone,
          role: 'farmer_shg',
          farmSize: Number(farmSize),
          cropsGrown: cropsGrown.split(',').map((s) => s.trim()),
          address: location,
          createdAt: serverTimestamp(),
          ...additionalData
      };

      setDoc(userRef, profileData)
          .then(() => {
              toast({
                  title: "Registration Successful!",
                  description: "Your farmer profile has been created.",
              });
              router.push('/login');
          })
          .catch((error) => {
              const permissionError = new FirestorePermissionError({
                  path: userRef.path,
                  operation: 'create',
                  requestResourceData: profileData,
              });
              errorEmitter.emit('permission-error', permissionError);
          });
  };

  const handleRegister = async () => {
    if (!name || !password || !farmSize || !cropsGrown || !location) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields.',
      });
      return;
    }
    
    if (!otpSent) {
        handleSendOtp();
        return;
    }

    if (!confirmationResult || !otp) {
        toast({ variant: "destructive", title: "OTP Required", description: "Please verify your phone number with OTP." });
        return;
    }

    setIsRegistering(true);
    try {
        const userCredential: UserCredential = await confirmationResult.confirm(otp);
        // Note: Firebase phone auth doesn't support password directly.
        // We'll associate the user data, but password isn't stored with phone auth in this way.
        // For a full email/pass equivalent, you'd link credentials, which is more complex.
        // Here, we're simplifying to phone-only login.
        createProfile(userCredential.user);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: error.message,
      });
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
                      disabled={otpSent}
                    />
                 </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-base font-medium" htmlFor="phone">
                Phone Number
              </Label>
                <PhoneInput
                    id="phone"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(value) => setPhone(value || '')}
                    className="h-auto p-4 text-base"
                    defaultCountry="IN"
                    disabled={otpSent}
                />
            </div>

            {otpSent && (
              <div className="flex flex-col gap-2">
                <Label className="text-base font-medium" htmlFor="otp">
                  Enter OTP
                </Label>
                <Input
                  id="otp"
                  placeholder="Enter the 6-digit code"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="h-auto p-4 text-base"
                  maxLength={6}
                />
              </div>
            )}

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
                  disabled={otpSent}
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
                  disabled={otpSent}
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
                  disabled={otpSent}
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
                  disabled={otpSent}
                />
              </div>
              <div ref={recaptchaContainerRef}></div>
        </main>
      </div>
      <div className="p-4 pb-8">
          <Button
            className="w-full rounded-full py-6 text-center text-base font-bold"
            onClick={handleRegister}
            disabled={isRegistering}
          >
            {isRegistering ? 'Processing...' : (otpSent ? 'Complete Registration' : 'Send OTP & Register')}
          </Button>
      </div>
    </div>
  );
}
