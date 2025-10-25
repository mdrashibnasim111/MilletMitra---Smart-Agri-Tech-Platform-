
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleResetPassword = async () => {
    if (!email) {
      toast({
        variant: 'destructive',
        title: 'Email Required',
        description: 'Please enter your email address.',
      });
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: 'Password Reset Email Sent',
        description: 'Check your inbox for a link to reset your password.',
      });
      router.push('/login');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error Sending Email',
        description: error.message,
      });
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <header className="flex items-center p-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/login">
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 text-xl font-bold text-center pr-10">Forgot Password</h1>
      </header>
      <main className="flex-1 flex flex-col justify-center px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Reset your password</h2>
          <p className="text-muted-foreground">
            Enter your registered email to receive a reset link.
          </p>
        </div>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleResetPassword(); }}>
          <div>
            <Label htmlFor="email" className="sr-only">Email</Label>
            <div className="relative">
               <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">mail</span>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12"
                />
            </div>
          </div>
          <Button type="submit" className="w-full h-12 text-base">
            Reset Password
          </Button>
        </form>
      </main>
      <footer className="py-6 text-center">
        <p className="text-sm text-muted-foreground">
          Remember your password?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline ml-1">
            Sign In
          </Link>
        </p>
      </footer>
    </div>
  );
}

    