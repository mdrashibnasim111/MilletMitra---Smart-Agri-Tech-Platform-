
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc }from 'firebase/firestore';

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      ></path>
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      ></path>
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      ></path>
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      ></path>
      <path d="M1 1h22v22H1z" fill="none"></path>
    </svg>
  );
}


export default function LoginPage() {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const handleLogin = () => {
    // Basic check to see if it's an email or not.
    // Firebase's signInWithEmailAndPassword can handle phone numbers
    // if they are linked to an email account, but we'll treat it as email for now.
    // For a real phone-only auth, you'd use PhoneAuthProvider.
    const isEmail = emailOrPhone.includes('@');
    const emailToLogin = isEmail ? emailOrPhone : `${emailOrPhone}@example.com`; // Placeholder for phone-based email

    signInWithEmailAndPassword(auth, isEmail ? emailOrPhone : emailToLogin, password)
      .catch((error: any) => {
         // Try again assuming it might be a phone number formatted as an email by the system.
        if (!isEmail) {
             signInWithEmailAndPassword(auth, emailOrPhone, password)
             .catch((e: any) => {
                toast({
                    variant: 'destructive',
                    title: 'Login Failed',
                    description: e.message,
                });
             })
        } else {
            toast({
            variant: 'destructive',
            title: 'Login Failed',
            description: error.message,
            });
        }
      });
  };

  const handleGoogleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .catch((error: any) => {
        toast({
          variant: 'destructive',
          title: 'Google Login Failed',
          description: error.message,
        });
      });
  };

  useEffect(() => {
    // Wait until the profile is loaded and we have user data.
    if (!isUserLoading && !isProfileLoading && user && userProfile) {
      const role = userProfile?.role as string;
      const roleToPath: Record<string, string> = {
          'admin': '/dashboard',
          'farmer_shg': '/home/farmer',
          'fpo': '/dashboard/fpo',
          'processor_startup': '/home/processor',
          'consumer': '/home/consumer'
      };
      const path = roleToPath[role] || '/home';
      router.replace(path);
    }
  }, [user, userProfile, isUserLoading, isProfileLoading, router]);


  // Show a loading screen while we check for user and profile data.
  if (isUserLoading || (user && isProfileLoading)) {
    return (
       <div className="flex items-center justify-center h-screen">
          <p>Loading...</p>
        </div>
    )
  }

  // If user is loaded and has a profile, they will be redirected by the useEffect.
  // A loading state here prevents flicker of the login form.
  if (user && userProfile) {
      return (
       <div className="flex items-center justify-center h-screen">
          <p>Redirecting...</p>
        </div>
    )
  }


  return (
    <div className="flex flex-col justify-between min-h-screen">
      <div className="flex-grow">
        <header className="p-4 flex items-center">
           <Button variant="ghost" size="icon" asChild>
            <Link href="/?step=3">
                <span className="material-symbols-outlined">arrow_back</span>
                <span className="sr-only">Back</span>
            </Link>
        </Button>
          <h1 className="text-lg font-bold flex-grow text-center">Sign In</h1>
        </header>
        <main className="px-4 py-6">
          <h2 className="text-2xl font-bold mb-8 text-center">Welcome Back!</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <div>
              <Label htmlFor="emailOrPhone">Email or Phone</Label>
              <div className="relative mt-1">
                 <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">person</span>
                <Input
                  id="emailOrPhone"
                  type="text"
                  placeholder="name@example.com or phone"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="text-sm text-primary font-medium hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative mt-1">
                 <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">key</span>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-col space-y-4 pt-4">
              <Button type="submit" className="w-full h-12">
                Sign In
              </Button>
              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t"></div>
                <span className="flex-shrink mx-4 text-sm text-muted-foreground">OR</span>
                <div className="flex-grow border-t"></div>
              </div>
              <Button variant="outline" className="w-full h-12" onClick={handleGoogleLogin} type="button">
                <GoogleIcon className="h-6 w-6 mr-3" />
                Sign In with Google
              </Button>
              <p className="text-center text-sm text-muted-foreground pt-4">
                Don't have an account?{' '}
                <Link href="/?step=4" className="font-bold text-primary hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
