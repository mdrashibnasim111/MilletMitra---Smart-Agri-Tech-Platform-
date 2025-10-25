
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Wand2 } from 'lucide-react';
import Link from 'next/link';

const suggestions = [
    {
        title: "Personalized Product Recommendations",
        description: "Get product suggestions based on your purchase history and preferences.",
        icon: "shopping_cart",
        link: "#"
    },
    {
        title: "Market Price Predictions",
        description: "AI-powered insights into future market trends for millet crops.",
        icon: "trending_up",
        link: "#"
    },
    {
        title: "Crop Health Diagnosis",
        description: "Upload a photo of your crop to get an AI-based health assessment.",
        icon: "grass",
        link: "#"
    }
]

export default function AiSuggestionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto py-8 md:py-12">
         <div className="text-center mb-12">
            <Wand2 className="h-12 w-12 mx-auto text-primary mb-4" />
            <h1 className="text-4xl font-bold font-headline">AI Suggestions</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Explore AI-powered features to enhance your experience on MilletMitra.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {suggestions.map((item) => (
                 <Card key={item.title} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex-row gap-4 items-center">
                        <div className="flex items-center justify-center bg-primary/10 text-primary rounded-lg size-12">
                            <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                        </div>
                        <div>
                            <CardTitle>{item.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>{item.description}</CardDescription>
                    </CardContent>
                    <CardContent>
                         <Button className="w-full" asChild>
                            <Link href={item.link}>Try Now</Link>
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
