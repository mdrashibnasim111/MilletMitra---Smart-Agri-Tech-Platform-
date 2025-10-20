'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, Check, Languages, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Logo } from '@/components/icons';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { doc, setDoc, updateDoc, getDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

const languages = [
  { id: 'en', name: 'English' },
  { id: 'hi', name: 'हिंदी (Hindi)' },
  { id: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
  { id: 'mr', name: 'मराठी (Marathi)' },
];

const roles = [
  { value: 'farmer_shg', label: 'Farmer/SHG' },
  { value: 'fpo', label: 'FPO' },
  { value: 'processor_startup', label: 'Processor/Startup' },
  { value: 'consumer', label: 'Consumer' },
];

function OnboardingComponent() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
      if (!user) return null;
      return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);
  
  useEffect(() => {
    const stepParam = searchParams.get('step');
    if (stepParam) {
      setStep(parseInt(stepParam));
    }
  }, [searchParams]);

  useEffect(() => {
    if (!isUserLoading && user && !isProfileLoading && userProfile?.role) {
      handleSignupComplete(userProfile.role);
    }
  }, [user, isUserLoading, userProfile, isProfileLoading]);

  const handleNext = useCallback(() => {
    if (step < 3) {
      const newStep = step + 1;
      setStep(newStep);
      router.push(`/?step=${newStep}`, { scroll: false });
    }
  },[step, router]);
  
  const handleSignupComplete = (role: string) => {
    const roleToPath: Record<string, string> = {
      'farmer_shg': '/home/farmer',
      'fpo': '/dashboard/fpo',
      'processor_startup': '/home/processor',
      'consumer': '/home/consumer',
      'admin': '/dashboard',
    };
    const path = roleToPath[role as string] || '/home';
    router.push(path);
  };

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  if (isUserLoading || (user && isProfileLoading)) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <p>Loading...</p>
      </div>
    );
  }
  
  // If user is logged in and has a role, they shouldn't be here
  if (user && userProfile?.role) {
      return (
        <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
          <p>Redirecting...</p>
        </div>
      );
  }


  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] py-12 px-4">
      <Card className="w-full max-w-lg mx-auto">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <Logo className="h-12 w-12 text-primary" />
          </div>
          <Progress value={progress} className="w-full h-2 mb-4" />
        </CardHeader>

        {step === 1 && <WelcomeStep onNext={handleNext} />}
        {step === 2 && <LanguageStep onNext={handleNext} />}
        {step === 3 && <ProfileStep onNext={handleSignupComplete} />}
      </Card>
    </div>
  );
}

export default function OnboardingPage() {
    return <OnboardingComponent />;
}


function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <>
      <CardContent className="text-center">
        <CardTitle className="text-3xl font-headline mb-2">
          Welcome to Shree Anna Connect
        </CardTitle>
        <CardDescription className="text-lg text-muted-foreground">
          Your digital gateway to the world of millets. Let&apos;s get you set
          up.
        </CardDescription>
      </CardContent>
      <CardFooter>
        <Button onClick={onNext} className="w-full" size="lg">
          Get Started <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </CardFooter>
    </>
  );
}

function LanguageStep({ onNext }: { onNext: () => void }) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  return (
    <>
      <CardHeader>
        <div className="flex items-center justify-center gap-2">
          <Languages className="w-8 h-8 text-primary" />
          <CardTitle className="text-2xl font-headline">
            Select Your Language
          </CardTitle>
        </div>
        <CardDescription className="text-center">
          Choose your preferred language for the platform.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedLanguage}
          onValueChange={setSelectedLanguage}
          className="grid grid-cols-2 gap-4"
        >
          {languages.map((lang) => (
            <Label
              key={lang.id}
              htmlFor={lang.id}
              className={`flex items-center justify-center gap-2 rounded-lg border p-4 cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground ${
                selectedLanguage === lang.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : ''
              }`}
            >
              <RadioGroupItem value={lang.id} id={lang.id} className="sr-only" />
              <span>{lang.name}</span>
            </Label>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter>
        <Button onClick={onNext} className="w-full">
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </>
  );
}

function ProfileStep({ onNext }: { onNext: (role: string) => void }) {
  const { user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const [name, setName] = useState('');
  const [role, setRole] = useState<string>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  useEffect(() => {
    if (user) {
      if(user.displayName) setName(user.displayName);
      if(user.email) setEmail(user.email);
    }
  }, [user]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !firestore) return;

    // If user is already logged in (e.g., via Google), just update their profile
    if (user) {
        if (!name || !role) {
            toast({ variant: "destructive", title: "Missing fields", description: "Please fill out all fields." });
            return;
        }
        const userRef = doc(firestore, 'users', user.uid);
        const profileData = { name, role };
        updateDoc(userRef, profileData)
          .then(() => {
            toast({ title: 'Profile updated!', description: 'Your profile is now complete.' });
            onNext(role);
          })
          .catch((error) => {
            errorEmitter.emit(
              'permission-error',
              new FirestorePermissionError({
                path: userRef.path,
                operation: 'update',
                requestResourceData: profileData,
              })
            );
          });
        return;
    }
    
    // If no user, proceed with standard email/password sign-up
    if (!name || !role || !email || !password) {
      toast({
        variant: 'destructive',
        title: 'Missing fields',
        description: 'Please fill out all fields to complete your profile.',
      });
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = userCredential.user;
      
      const userRef = doc(firestore, 'users', newUser.uid);
      const newProfile = {
        name,
        email,
        role,
        createdAt: new Date(),
      };

      setDoc(userRef, newProfile)
        .catch(error => {
          errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({
              path: userRef.path,
              operation: 'create',
              requestResourceData: newProfile,
            })
          );
        });
      
      toast({
        title: 'Sign-up successful!',
        description: 'Your profile has been created.',
      });
      onNext(role);

    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        toast({
          title: 'Email already in use',
          description: 'This email is already registered. Redirecting to login...',
        });
        setTimeout(() => router.push('/login'), 2000);
      } else {
        toast({
          variant: 'destructive',
          title: 'Sign-up Failed',
          description: error.message || 'An unexpected error occurred.',
        });
      }
    }
  };

  return (
    <>
      <CardHeader>
        <div className="flex items-center justify-center gap-2">
          <UserPlus className="w-8 h-8 text-primary" />
          <CardTitle className="text-2xl font-headline">
            Complete Your Profile
          </CardTitle>
        </div>
        <CardDescription className="text-center">
          Tell us a bit about yourself to personalize your experience.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSignUp}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">I am a...</Label>
              <Select onValueChange={setRole} value={role} required>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            { !user && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </>
            )}
          </div>
          <CardFooter className="px-0 pt-6">
            <Button type="submit" className="w-full">
              Complete Sign Up <Check className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </form>
      </CardContent>
    </>
  );
}
