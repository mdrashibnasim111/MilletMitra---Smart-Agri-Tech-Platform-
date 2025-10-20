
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
      if (!allowedRoles || allowedRoles.length === 0) return true; // No roles required
      return allowedRoles.includes(userRole);
    }, [user, userRole, allowedRoles]);

    useEffect(() => {
      if (!isLoading && user && !isAuthorized) {
        // Optional: redirect to a specific 'unauthorized' page
        router.replace('/home'); 
      }
    }, [isLoading, user, isAuthorized, router]);
    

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
