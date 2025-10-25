
'use client';

import { useState, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Label } from "@/components/ui/label"
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { roles } from '@/lib/roles';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, UserCredential, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/context/language-context';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

function isEmail(input: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(input);
}

function OnboardingStepper({ activeStep }: { activeStep: number }) {
    return (
        <div className="flex w-full items-center justify-center gap-2 py-4">
            {[1, 2, 3, 4].map(step => (
                <div key={step} className={`h-2.5 w-2.5 rounded-full ${activeStep === step ? 'bg-primary' : 'bg-accent/30'}`}></div>
            ))}
        </div>
    );
}

function OnboardingStep1() {
  return (
    <div className="flex h-screen flex-col justify-between">
      <div>
        <header className="p-4">
          <h1 className="text-center text-lg font-bold">Sign Up</h1>
        </header>
        <OnboardingStepper activeStep={1} />
        <main className="flex flex-col items-center justify-center px-6 text-center mt-24">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Welcome to MilletMitra</h2>
            <p className="text-base text-foreground/80">
              Let's get you started with connecting to the world of millets.
            </p>
          </div>
        </main>
      </div>
      <footer className="w-full px-6 pt-0 pb-12 h-[156px] flex flex-col justify-start">
        <Button className="w-full" asChild>
          <Link href="/?step=2">Get Started</Link>
        </Button>
      </footer>
    </div>
  );
}

function OnboardingStep2() {
  const { language, setLanguage, languages } = useLanguage();
  return (
    <div className="flex flex-col min-h-screen justify-between">
      <div>
        <header className="flex items-center p-4">
          <Button variant="ghost" size="icon" asChild>
              <Link href="/?step=1">
                  <span className="material-symbols-outlined">arrow_back</span>
                  <span className="sr-only">Back</span>
              </Link>
          </Button>
          <h1 className="text-lg font-bold text-center flex-1 pr-10">Select Language</h1>
        </header>
        <OnboardingStepper activeStep={2} />
        <main className="flex-grow px-4">
          <p className="text-muted-foreground text-center mb-6">
            Your selection will apply to the entire app.
          </p>
          <div className="max-w-md mx-auto">
            <Label htmlFor="language-select" className="text-base font-medium">Language</Label>
            <Select onValueChange={setLanguage} defaultValue={language}>
                <SelectTrigger id="language-select" className="mt-2 h-14 text-base">
                  <SelectValue placeholder="Select a language..." />
                </SelectTrigger>
                <SelectContent>
                  {languages.map(lang => (
                    <SelectItem key={lang.id} value={lang.id} className="text-base">
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
          </div>
        </main>
      </div>
      <footer className="w-full px-6 pt-0 pb-12 h-[156px] flex flex-col justify-start">
        <Button asChild>
            <Link href="/?step=3">Confirm</Link>
        </Button>
      </footer>
    </div>
  );
}

function OnboardingStep3() {
  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div className="flex-grow">
        <header className="p-4 flex items-center">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/?step=2">
                <span className="material-symbols-outlined">arrow_back</span>
                <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="text-lg font-bold flex-grow text-center">Sign up</h1>
          <div className="w-10"></div>
        </header>
        <OnboardingStepper activeStep={3} />
        <main className="px-4 py-6">
          <h2 className="text-2xl font-bold mb-8 text-center">Authentication</h2>
          <p className="text-center text-muted-foreground">
            Please sign in or sign up to continue.
          </p>
          <div className="flex flex-col space-y-4 pt-6">
            <Button asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/?step=4">Sign Up</Link>
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}

function OnboardingStep4() {
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [role, setRole] = useState<string>('consumer');
  const { language } = useLanguage();

  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const isPhone = !isEmail(emailOrPhone) && emailOrPhone.length > 5;
  const isMail = isEmail(emailOrPhone);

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
    if (!emailOrPhone || !isValidPhoneNumber(emailOrPhone)) {
        toast({
            variant: "destructive",
            title: "Invalid Phone Number",
            description: "Please enter a valid phone number.",
        });
        return;
    }

    setIsLoading(true);
    try {
        const recaptchaVerifier = generateRecaptcha();
        if (recaptchaVerifier && auth) {
            const confirmation = await signInWithPhoneNumber(auth, emailOrPhone, recaptchaVerifier);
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
        setIsLoading(false);
    }
  };
  
  const createProfile = (user: any, additionalData: object = {}) => {
      if (!firestore) return;
      const userRef = doc(firestore, 'users', user.uid);
      const profileData = {
          id: user.uid,
          name,
          email: user.email || (isMail ? emailOrPhone : ''),
          phone: user.phoneNumber || (!isMail ? emailOrPhone : ''),
          role,
          language,
          createdAt: serverTimestamp(),
          ...additionalData
      };

      setDoc(userRef, profileData)
          .then(() => {
              toast({
                  title: "Account Created!",
                  description: "Please sign in to continue.",
              });
              router.push('/login'); 
          })
          .catch(async (error) => {
              const permissionError = new FirestorePermissionError({
                  path: userRef.path,
                  operation: 'create',
                  requestResourceData: profileData,
              });
              errorEmitter.emit('permission-error', permissionError);
          });
  };

  const handlePhoneSignUp = async () => {
    if (!confirmationResult || !otp) {
        toast({ variant: "destructive", title: "OTP Required", description: "Please verify your phone number with OTP." });
        return;
    }
    setIsLoading(true);
    try {
        const userCredential: UserCredential = await confirmationResult.confirm(otp);
        createProfile(userCredential.user);
    } catch (error: any) {
        toast({ variant: "destructive", title: "Authentication Error", description: error.message });
    } finally {
        setIsLoading(false);
    }
  }

  const handleEmailSignUp = async () => {
    setIsLoading(true);
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, emailOrPhone, password);
        createProfile(userCredential.user);
    } catch (error: any) {
        toast({ variant: "destructive", title: "Authentication Error", description: error.message });
    } finally {
        setIsLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!name || !password || !confirmPassword || !emailOrPhone) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill out all required fields." });
      return;
    }
    if (password !== confirmPassword) {
      toast({ variant: "destructive", title: "Passwords do not match", description: "Please re-enter your password." });
      return;
    }
    if (!agreed) {
      toast({ variant: "destructive", title: "Terms and Conditions", description: "You must agree to the terms and conditions." });
      return;
    }
    
    if (isMail) {
      handleEmailSignUp();
    } else if (otpSent) {
      handlePhoneSignUp();
    }
  };

  const renderPrimaryButton = () => {
    if (isPhone && !otpSent) {
        return (
            <Button type="button" onClick={handleSendOtp} className="w-full text-base font-bold" disabled={isLoading}>
                {isLoading ? 'Sending...' : 'Send OTP'}
            </Button>
        );
    }
    return (
        <Button type="submit" className="w-full text-base font-bold" disabled={isLoading}>
            {isLoading ? 'Processing...' : 'Sign Up'}
        </Button>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center p-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/?step=3">
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 text-center text-xl font-bold pr-10">Sign Up</h1>
      </header>
       <OnboardingStepper activeStep={4} />
      <main className="flex-grow flex flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md mx-auto space-y-6">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSignUp(); }}>
            <div>
              <Label htmlFor="full-name">Full Name</Label>
              <Input
                id="full-name"
                placeholder="Enter your full name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1"
                disabled={otpSent}
              />
            </div>
             <div>
              <Label htmlFor="emailOrPhone">Email or Phone</Label>
              {isPhone ? (
                 <PhoneInput
                    id="emailOrPhone"
                    placeholder="Enter phone number"
                    value={emailOrPhone}
                    onChange={(value) => setEmailOrPhone(value || '')}
                    className="mt-1"
                    defaultCountry="IN"
                    disabled={otpSent}
                  />
              ) : (
                <Input
                  id="emailOrPhone"
                  placeholder="Enter your email or phone"
                  type="text"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  className="mt-1"
                  disabled={otpSent}
                />
              )}
            </div>
            {otpSent && isPhone && (
                <div>
                    <Label htmlFor="otp">Enter OTP</Label>
                    <Input
                        id="otp"
                        placeholder="Enter the 6-digit code"
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="mt-1"
                        maxLength={6}
                    />
                </div>
            )}
            
            {(!isPhone || !otpSent) && (
              <>
                 <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        placeholder="Enter your password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1"
                        disabled={otpSent}
                    />
                </div>
                <div>
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input
                        id="confirm-password"
                        placeholder="Confirm your password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="mt-1"
                        disabled={otpSent}
                    />
                </div>
              </>
            )}
             <div>
              <Label htmlFor="role">I am a...</Label>
              <Select onValueChange={setRole} defaultValue={role} disabled={otpSent}>
                <SelectTrigger id="role" className="mt-1">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center">
              <Checkbox
                id="terms"
                checked={agreed}
                onCheckedChange={(checked) => setAgreed(checked as boolean)}
                disabled={otpSent}
              />
              <Label htmlFor="terms" className="ml-2 block text-sm">
                I agree to the <Link href="#" className="font-medium text-primary hover:text-primary/80">Terms and Conditions</Link>
              </Label>
            </div>
            <div ref={recaptchaContainerRef}></div>
            <div>
              {renderPrimaryButton()}
            </div>
          </form>
        </div>
      </main>
      <footer className="pb-6 pt-4 text-center">
        <p className="text-sm">
          Already have an account? <Link href="/login" className="font-medium text-primary hover:text-primary/80">Sign In</Link>
        </p>
      </footer>
    </div>
  );
}


export default function OnboardingPage() {
  const searchParams = useSearchParams();
  const step = searchParams.get('step') || '1';

  switch (step) {
    case '1':
      return <OnboardingStep1 />;
    case '2':
      return <OnboardingStep2 />;
    case '3':
      return <OnboardingStep3 />;
    case '4':
      return <OnboardingStep4 />;
    default:
      return <OnboardingStep1 />;
  }
}

    