
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Leaf, LineChart, ShoppingCart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo, TractorIcon } from '@/components/icons';
import { Header } from '@/components/layout/header';
import { useLanguage } from '@/context/language-context';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero_image');

const originalTexts = {
  title: 'Connecting Millet Farmers to the Nation',
  description: 'Shree Anna Connect is a digital marketplace dedicated to millets, bringing together farmers, producers, and consumers on a single, trusted platform.',
};

export default function HomePage() {
  const { language } = useLanguage();
  const [translatedTitle, setTranslatedTitle] = useState(originalTexts.title);
  const [translatedDescription, setTranslatedDescription] = useState(originalTexts.description);
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    async function translateText(text: string, targetLang: string) {
      // Do not call the API if there is no text to translate.
      if (!text || !text.trim()) return "";
      
      if (targetLang === 'en') return text;
      
      try {
        const res = await fetch("https://libretranslate.com/translate", {
          method: "POST",
          body: JSON.stringify({ q: text, source: "en", target: targetLang, format: "text" }),
          headers: { "Content-Type": "application/json" }
        });
        if (!res.ok) {
          // Instead of throwing an error, log it and return original text
          console.error('Translation API request failed with status:', res.status);
          return text;
        }
        const data = await res.json();
        return data.translatedText || text;
      } catch (error) {
        console.error("Translation failed:", error);
        return text; // Fallback to original text on error
      }
    }

    async function handleLanguageChange() {
      if (language === 'en') {
        setTranslatedTitle(originalTexts.title);
        setTranslatedDescription(originalTexts.description);
        return;
      }

      setIsTranslating(true);
      const [newTitle, newDescription] = await Promise.all([
        translateText(originalTexts.title, language),
        translateText(originalTexts.description, language),
      ]);
      setTranslatedTitle(newTitle);
      setTranslatedDescription(newDescription);
      setIsTranslating(false);
    }

    handleLanguageChange();

  }, [language]);


  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
       <section
        className="relative h-screen bg-cover bg-center flex flex-col justify-end"
        style={{
          backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.1) 60%), url("${heroImage?.imageUrl}")`
        }}
      >
        <div className="p-6 text-white flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold">{isTranslating ? 'Translating...' : translatedTitle}</h1>
            <p className="text-base text-gray-200">
              {!isTranslating && translatedDescription}
            </p>
          </div>
          <div className="flex flex-row justify-center gap-4 py-8">
            <Button asChild className="flex-1 max-w-[180px] h-12 rounded-xl text-base font-bold">
              <Link href="/products">
                Explore Products
              </Link>
            </Button>
            <Button asChild variant="secondary" className="flex-1 max-w-[180px] h-12 rounded-xl text-base font-bold bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
              <Link href="/join-farmer">
                Join as a Farmer
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Why Shree Anna Connect?</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We empower every link in the millet supply chain, from farm to fork, ensuring quality, transparency, and fair prices.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 mt-12">
            <div className="grid gap-1 text-center p-6 rounded-lg">
              <div className="mx-auto w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Farm-to-Fork Traceability</h3>
              <p className="text-sm text-muted-foreground">
                Scan a QR code to know the journey of your food, ensuring quality and authenticity.
              </p>
            </div>
            <div className="grid gap-1 text-center p-6 rounded-lg">
              <div className="mx-auto w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4">
                <HeartHandshake className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Fair Prices for Farmers</h3>
              <p className="text-sm text-muted-foreground">
                By eliminating middlemen, we ensure farmers get the compensation they deserve for their hard work.
              </p>
            </div>
            <div className="grid gap-1 text-center p-6 rounded-lg">
              <div className="mx-auto w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4">
                <LineChart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Promoting Millet Entrepreneurship</h3>
              <p className="text-sm text-muted-foreground">
                A dedicated platform for startups and processors to source raw materials and sell value-added products.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Featured Products</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore a wide range of raw and processed millet products directly from our trusted partners.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="schemes" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col gap-4 rounded-xl bg-card p-4 shadow-md">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-primary tracking-tight">Explore Government Schemes</h2>
            </div>
            <div className="relative w-full overflow-hidden rounded-lg">
              <Image
                alt="Farmers working in a field, symbolizing government support for agriculture"
                className="h-48 w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAclrEZL0yuEKYL5dfKvR1IhAZZduy91_gzDySphGAP82Ub1YyFv5uTGbPFoKx8H0I5oj4ZdYjbKGo09yUZ_Imo-h5WU5z5XEyNlyoj4CCcKefCL7hz5xEAMhpl9gc8HK_i6jCE_tq74b7vTIsmzlGJtcUhoJ7JxIjt2MaonfrXnXwQyv7dSh3kjh9ep6fiMhIR_s7s34NfIp2VdSEcbrTb9GnPxWy9aTK-l1qNwSL28eN_7TD6uFM-_9fQKDRpf06z_rtSaxF_Qyk"
                width={600}
                height={192}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <p className="text-muted-foreground text-center text-base mt-1">Discover various government initiatives to empower farmers and agri-businesses.</p>
            <div className="flex items-center justify-center pt-2">
              <Button asChild className="w-full h-12 text-base font-bold">
                <Link href="/schemes">
                  <span className="truncate">Explore All Schemes</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold font-headline tracking-tighter md:text-4xl/tight">Join Our Growing Platform</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Are you a farmer, a processor, or a buyer? We have a place for you.
            </p>
          </div>
          <div className="mx-auto w-full max-w-4xl grid sm:grid-cols-3 gap-6 mt-8">
            <Card className="text-left">
              <CardHeader>
                <TractorIcon className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-headline">Farmers & SHGs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">List your produce, get fair pricing, and connect with a national market.</p>
                <Button variant="link" className="px-0 mt-2" asChild>
                  <Link href="/join-farmer">Register as a Farmer <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="text-left">
              <CardHeader>
                <Logo className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-headline">Processors & Startups</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Source certified raw materials and market your value-added products.</p>
                <Button variant="link" className="px-0 mt-2" asChild>
                  <Link href="/?step=4">Register as a Processor <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="text-left">
              <CardHeader>
                <ShoppingCart className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-headline">Buyers & Consumers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Buy authentic, healthy millet products directly from the source.</p>
                <Button variant="link" className="px-0 mt-2" asChild>
                  <Link href="/?step=4">Start Shopping <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
