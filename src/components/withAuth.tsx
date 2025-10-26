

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

    const isLoading = isUserLoading || (user && isProfileLoading);

    useEffect(() => {
      if (!isLoading && !user) {
        router.replace('/login');
      }
    }, [user, isLoading, router]);

    const userRole = userProfile?.role as string;
    const isAuthorized = useMemo(() => {
      if (!user || !userRole) return false;
      if (userRole === 'admin') return true;
      if (!allowedRoles || allowedRoles.length === 0) return true;
      return allowedRoles.includes(userRole);
    }, [user, userRole, allowedRoles]);

    useEffect(() => {
      if (!isLoading && user && !isAuthorized) {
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
