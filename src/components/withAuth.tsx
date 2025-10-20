
'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export function withAuth(Component: React.ComponentType<any>, allowedRoles?: string[]) {
  return function WithAuth(props: any) {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const userDocRef = useMemoFirebase(() => {
      if (!user) return null;
      return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

    const isLoading = isUserLoading || isProfileLoading;

    useEffect(() => {
      if (!isLoading && !user) {
        router.replace('/login');
      }
    }, [user, isLoading, router]);

    const userRole = userProfile?.role;
    const isAuthorized = useMemo(() => {
      if (!user || !userRole) return false;
      if (allowedRoles?.includes('admin') && userRole === 'admin') return true;
      if (!allowedRoles || allowedRoles.length === 0) return true; // No roles required
      return allowedRoles.includes(userRole);
    }, [user, userRole, allowedRoles]);

    useEffect(() => {
      if (!isLoading && user && !isAuthorized) {
        // Redirect to a more appropriate page based on role if they land somewhere wrong
        const role = userProfile?.role;
         const roleToPath: Record<string, string> = {
            'admin': '/dashboard',
            'farmer_shg': '/home/farmer',
            'fpo': '/dashboard/fpo',
            'processor_startup': '/home/processor',
            'consumer': '/home/consumer'
        };
        const path = roleToPath[role as string] || '/home';
        router.replace(path); 
      }
    }, [isLoading, user, isAuthorized, router, userProfile]);
    

    if (isLoading || !user || !isAuthorized) {
      return (
        <div className="flex items-center justify-center h-screen">
          <p>Loading...</p>
        </div>
      );
    }

    return <Component {...props} />;
  };
}
