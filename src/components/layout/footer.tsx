
'use client';

import Link from 'next/link';
import { Logo } from '../icons';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export function Footer() {
  const { user } = useUser();
  const firestore = useFirestore();
  
  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile } = useDoc(userDocRef);

  const getDashboardHref = () => {
    if (!userProfile || !userProfile.role) {
      return "/login";
    }
    const role = userProfile.role as string;
    const roleToPath: Record<string, string> = {
      'admin': '/dashboard',
      'farmer_shg': '/home/farmer',
      'fpo': '/dashboard/fpo',
      'processor_startup': '/home/processor',
      'consumer': '/home/consumer'
    };
    return roleToPath[role] || '/home';
  }

  return (
    <footer className="bg-secondary">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Shree Anna Connect</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering millet farmers and connecting them to the world.
            </p>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/home#products" className="text-muted-foreground hover:text-foreground">Products</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-foreground">Login</Link></li>
              <li><Link href={getDashboardHref()} className="text-muted-foreground hover:text-foreground">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">For Partners</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/?step=3" className="text-muted-foreground hover:text-foreground">Farmers & SHGs</Link></li>
              <li><Link href="/?step=3" className="text-muted-foreground hover:text-foreground">Processors</Link></li>
              <li><Link href="/?step=3" className="text-muted-foreground hover:text-foreground">Buyers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Shree Anna Connect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
