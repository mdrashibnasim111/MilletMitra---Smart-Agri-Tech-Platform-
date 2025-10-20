'use client';

import { withAuth } from '@/components/withAuth';
import HomePage from '../page';

function ConsumerHomePage() {
  // This could be a slimmed down version of the main home page
  // or a different experience altogether.
  return <HomePage />;
}

export default withAuth(ConsumerHomePage, ['consumer']);
