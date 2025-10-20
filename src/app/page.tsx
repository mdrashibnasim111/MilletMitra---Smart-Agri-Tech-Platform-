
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
            <Link href="/login">Next</Link>
        </Button>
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
    default:
      return <OnboardingStep1 />;
  }
}
