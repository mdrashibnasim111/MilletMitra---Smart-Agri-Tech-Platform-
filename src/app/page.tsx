
'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { roles } from '@/lib/roles';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/context/language-context';

const languages = [
  { id: 'en', name: 'English' },
  { id: 'hi', name: 'Hindi' },
  { id: 'mr', name: 'Marathi' },
  { id: 'ta', name: 'Tamil' },
  { id: 'te', name: 'Telugu' },
  { id: 'kn', name: 'Kannada' },
  { id: 'pa', name: 'Punjabi' },
];

function OnboardingStep1() {
  return (
    <div className="flex h-screen flex-col">
      <header className="p-4">
        <h1 className="text-center text-lg font-bold">Sign Up</h1>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Welcome to Millet Connect</h2>
          <p className="text-base text-foreground/80">
            Let's get you started with connecting to the world of millets.
          </p>
        </div>
      </main>
      <footer className="p-6">
        <div className="flex w-full items-center justify-center gap-2 pb-8">
          <div className="h-2 w-2 rounded-full bg-primary"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
        </div>
        <Button className="w-full" asChild>
            <Link href="/?step=2">Get Started</Link>
        </Button>
      </footer>
    </div>
  );
}

function OnboardingStep2() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="flex flex-col min-h-screen">
       <header className="flex items-center p-4">
        <Button variant="ghost" size="icon" asChild>
            <Link href="/?step=1">
                <ArrowLeft/>
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 pr-10">Select Language</h1>
      </header>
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
       <footer className="p-4 pb-8">
         <div className="flex w-full items-center justify-center gap-2 pb-8">
          <div className="h-2 w-2 rounded-full bg-accent"></div>
          <div className="h-2 w-2 rounded-full bg-primary"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
        </div>
        <Button className="w-full h-12 text-base font-bold" asChild>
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
                <ArrowLeft/>
                <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="text-lg font-bold flex-grow text-center">Sign up</h1>
          <div className="w-10"></div>
        </header>
        <div className="flex justify-center items-center gap-2 py-4">
          <div className="h-2.5 w-2.5 rounded-full bg-accent"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-accent"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-primary"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-accent"></div>
        </div>
        <main className="px-4 py-6">
          <h2 className="text-2xl font-bold mb-8 text-center">Authentication</h2>
          <div className="space-y-4">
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
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [role, setRole] = useState<string>('consumer'); // Default role

  const handleSignUp = async () => {
    if (!name || !email || !password || !confirmPassword) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill out all fields.",
      });
      return;
    }
    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Passwords do not match",
        description: "Please re-enter your password.",
      });
      return;
    }
    if (!agreed) {
      toast({
        variant: "destructive",
        title: "Terms and Conditions",
        description: "You must agree to the terms and conditions.",
      });
      return;
    }
    
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (user && firestore) {
        const userRef = doc(firestore, 'users', user.uid);
        const profileData = {
          name,
          email,
          role, // Use the default or selected role
          createdAt: serverTimestamp(),
        };

        setDoc(userRef, profileData)
          .then(() => {
            toast({
              title: "Account Created!",
              description: "Your profile has been successfully created.",
            });
            router.push('/login'); 
          })
          .catch(async (error) => {
            // This is the new, improved error handling.
            const permissionError = new FirestorePermissionError({
              path: userRef.path,
              operation: 'create',
              requestResourceData: profileData,
            });
            errorEmitter.emit('permission-error', permissionError);
          });
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: error.message,
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center p-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/?step=3">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 text-center text-xl font-bold pr-10">Sign Up</h1>
      </header>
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
              />
            </div>
            <div>
              <Label htmlFor="email-phone">Email/Phone</Label>
              <Input
                id="email-phone"
                placeholder="Enter your email or phone"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                placeholder="Enter your password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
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
              />
            </div>
             <div>
              <Label htmlFor="role">Role</Label>
              <Select onValueChange={setRole} defaultValue={role}>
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
              />
              <Label htmlFor="terms" className="ml-2 block text-sm">
                I agree to the <Link href="#" className="font-medium text-primary hover:text-primary/80">Terms and Conditions</Link>
              </Label>
            </div>
            <div>
              <Button type="submit" className="w-full text-base font-bold">
                Sign Up
              </Button>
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
