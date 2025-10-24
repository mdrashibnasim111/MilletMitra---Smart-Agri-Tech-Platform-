
'use client';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const governmentSchemes = [
  {
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    description: 'A comprehensive crop insurance scheme to protect farmers against financial losses due to unforeseen events.',
    link: '#',
  },
  {
    title: 'Kisan Credit Card (KCC) Scheme',
    description: 'Provides farmers with timely access to credit for their cultivation and other agricultural needs.',
    link: '#',
  },
  {
    title: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    description: 'A central sector scheme with 100% funding from Government of India that provides income support to all landholding farmer families.',
    link: '#',
  },
  {
    title: 'National Food Security Mission (NFSM)',
    description: 'Aims to increase the production of rice, wheat, pulses, coarse cereals (maize and barley) and nutri-cereals through area expansion and productivity enhancement.',
    link: '#',
  },
];

export default function GovernmentSchemesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline">Government Schemes</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Explore various government schemes designed to support farmers and promote agriculture in India.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {governmentSchemes.map((scheme, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{scheme.title}</CardTitle>
                <CardDescription>{scheme.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <Link href={scheme.link} target="_blank" rel="noopener noreferrer">
                    Learn More
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
