

'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import HomePage from './home/page';

export default function OnboardingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // If a user lands on the root, but has a step parameter,
  // redirect them to the home page but keep the step.
  // This handles old bookmarks while making guest mode the default.
  const step = searchParams.get('step');
  if (step) {
      router.replace(`/home?step=${step}`);
      return null; // Render nothing while redirecting
  }
  
  // Default to showing the homepage for guest users.
  return <HomePage />;
}
