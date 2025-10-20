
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
import { doc, setDoc } from 'firebase/firestore';
import { useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';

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
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center p-4">
        <Button variant="ghost" size="icon" asChild>
            <Link href="/?step=1">
                <ArrowLeft/>
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 pr-10">Language</h1>
      </header>
      <main className="flex-grow px-4">
        <h2 className="text-2xl font-bold mb-6">Select your preferred language</h2>
        <RadioGroup defaultValue="en" className="space-y-3">
          {languages.map(lang => (
             <Label key={lang.id} htmlFor={`lang-${lang.id}`} className="flex items-center justify-between p-4 rounded-lg border has-[:checked]:border-primary has-[:checked]:bg-primary/10 dark:has-[:checked]:bg-primary/20 transition-colors duration-200">
                <span className="font-medium">{lang.name}</span>
                <RadioGroupItem value={lang.id} id={`lang-${lang.id}`} />
             </Label>
          ))}
        </RadioGroup>
      </main>
      <footer className="p-4 pb-8">
        <Button className="w-full" asChild>
            <Link href="/?step=3">Next</Link>
        </Button>
      </footer>
    </div>
  );
}

function OnboardingStep3() {
    const router = useRouter();
    const auth = useAuth();
    const firestore = useFirestore();
    const { toast } = useToast();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [district, setDistrict] = useState('');
    const [role, setRole] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleContinue = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        if (!auth || !firestore) {
            toast({ variant: "destructive", title: "Firebase not initialized" });
            setIsLoading(false);
            return;
        }

        if (!name || !email || !password || !district || !role) {
            toast({ variant: "destructive", title: "All fields are required" });
            setIsLoading(false);
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            const profileData = {
                name,
                email,
                district,
                role,
                createdAt: new Date(),
            };

            const userRef = doc(firestore, 'users', user.uid);
            
            setDoc(userRef, profileData)
              .catch((serverError) => {
                errorEmitter.emit(
                  'permission-error',
                  new FirestorePermissionError({
                    path: userRef.path,
                    operation: 'create',
                    requestResourceData: profileData,
                  })
                )
              });

            toast({ title: "Account created successfully!" });
            router.push('/?step=4');

        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Registration Failed",
                description: error.message || "An unexpected error occurred."
            });
        } finally {
            setIsLoading(false);
        }
    };
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center p-4">
        <Button variant="ghost" size="icon" asChild>
            <Link href="/?step=2">
                <ArrowLeft/>
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 pr-10">Sign up</h1>
      </header>
        <div className="flex justify-center items-center gap-2 py-4">
            <div className="w-2.5 h-2.5 rounded-full bg-accent"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-accent"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-accent"></div>
        </div>
      <main className="flex-grow px-4 py-6">
        <h2 className="text-2xl font-bold mb-8">Complete Profile</h2>
        <form className="space-y-4" onSubmit={handleContinue}>
          <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <Input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <Input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <Input placeholder="District" value={district} onChange={e => setDistrict(e.target.value)} required />
          <Select onValueChange={setRole} value={role}>
            <SelectTrigger>
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              {roles.filter(r => r.value !== 'admin').map(r => (
                <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </form>
      </main>
      <footer className="p-4 pb-8">
        <Button className="w-full" onClick={handleContinue} disabled={isLoading}>
          {isLoading ? 'Continuing...' : 'Continue'}
        </Button>
      </footer>
    </div>
  );
}

function OnboardingStep4() {
  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div className="flex-grow">
        <header className="p-4 flex items-center">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/?step=3">
                    <ArrowLeft/>
                    <span className="sr-only">Back</span>
                </Link>
            </Button>
            <h1 className="text-lg font-bold flex-grow text-center">Sign up</h1>
            <div className="w-6"></div>
        </header>
        <div className="flex justify-center items-center gap-2 py-4">
            <div className="w-2.5 h-2.5 rounded-full bg-accent"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-accent"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-accent"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
        </div>
        <main className="px-4 py-6">
            <h2 className="text-2xl font-bold mb-8 text-center">Authentication</h2>
            <div className="space-y-4">
                <p className="text-center text-muted-foreground">Please sign in or sign up to continue.</p>
                <div className="flex flex-col space-y-4 pt-6">
                    <Button className="w-full h-12" asChild>
                        <Link href="/login">Sign In</Link>
                    </Button>
                    <Button className="w-full h-12" variant="outline" asChild>
                        <Link href="/?step=3">Sign Up</Link>
                    </Button>
                </div>
            </div>
        </main>
      </div>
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
