'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const handleRedirect = useCallback((role: string) => {
      const roleToPath: Record<string, string> = {
        'admin': '/dashboard',
        'farmer_shg': '/home/farmer',
        'fpo': '/dashboard/fpo',
        'processor_startup': '/home/processor',
        'consumer': '/home/consumer'
      };
      const path = roleToPath[role] || '/home';
      router.push(path);
  }, [router]);


  useEffect(() => {
    if (user && userProfile) {
      // If user has a role, redirect them.
      if (userProfile.role) {
        handleRedirect(userProfile.role as string);
      } else if (!isProfileLoading) {
        // If user has no role, redirect to onboarding to select one.
        router.push('/?step=3');
      }
    }
  }, [user, userProfile, isProfileLoading, router, handleRedirect]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    if (!email || !password) {
      toast({
        variant: 'destructive',
        title: 'Missing fields',
        description: 'Please enter both email and password.',
      });
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // The useEffect will handle the redirect
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: error.message || 'An unexpected error occurred.',
      });
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth || !firestore) return;
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        const gUser = result.user;

        const userDocRef = doc(firestore, 'users', gUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            // New user, create a document without a role
            const newUserProfile = {
                name: gUser.displayName,
                email: gUser.email,
                createdAt: new Date(),
                // role is intentionally omitted
            };
            setDoc(userDocRef, newUserProfile)
              .catch((error) => {
                  errorEmitter.emit(
                    'permission-error',
                    new FirestorePermissionError({
                      path: userDocRef.path,
                      operation: 'create',
                      requestResourceData: newUserProfile,
                    })
                  )
              });

             toast({
                title: 'Welcome!',
                description: 'Please complete your profile to continue.',
            });
            // The useEffect will redirect to profile completion
        }
        // If user exists, the main useEffect will handle redirection based on their role
    } catch (error: any) {
        console.error("Google sign-in error:", error);
        toast({
            variant: 'destructive',
            title: 'Google Sign-In Failed',
            description: error.message || 'Could not sign in with Google.',
        });
    }
  };


  if (isUserLoading || (user && isProfileLoading)) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-14rem)]">
        <p>Loading...</p>
      </div>
    );
  }

  // This prevents the login form from flashing while redirecting
  if (user && userProfile?.role) {
    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-14rem)]">
            <p>Redirecting...</p>
        </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-14rem)] py-12">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader className="space-y-1 text-center">
          <Logo className="mx-auto h-12 w-12 text-primary" />
          <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="#"
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
              <Button variant="outline" className="w-full" onClick={handleGoogleLogin} type="button">
                Login with Google
              </Button>
              <Button variant="secondary" className="w-full">
                Login with Phone
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
