
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Leaf, HeartHandshake, LineChart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TractorIcon } from '@/components/icons';
import { Header } from '@/components/layout/header';
import { HomeHero } from '@/components/home-hero';
import { useLanguage } from '@/context/language-context';

const originalTexts = {
    sectionWhy: {
        title: "Why MilletMitra?",
        description: "We empower every link in the millet supply chain, from farm to fork, ensuring quality, transparency, and fair prices.",
        feature1Title: "Farm-to-Fork Traceability",
        feature1Desc: "Scan a QR code to know the journey of your food, ensuring quality and authenticity.",
        feature2Title: "Fair Prices for Farmers",
        feature2Desc: "By eliminating middlemen, we ensure farmers get the compensation they deserve for their hard work.",
        feature3Title: "Promoting Millet Entrepreneurship",
        feature3Desc: "A dedicated platform for startups and processors to source raw materials and sell value-added products.",
    },
    sectionProducts: {
        title: "Featured Products",
        description: "Explore a wide range of raw and processed millet products directly from our trusted partners.",
        viewAll: "View All Products",
    },
    sectionSchemes: {
        title: "Explore Government Schemes",
        description: "Discover various government initiatives to empower farmers and agri-businesses.",
        exploreAll: "Explore All Schemes",
    },
    sectionJoin: {
        title: "Join Our Growing Platform",
        description: "Are you a farmer, a processor, or a buyer? We have a place for you.",
        card1Title: "Farmers & SHGs",
        card1Desc: "List your produce, get fair pricing, and connect with a national market.",
        card1Action: "Register as a Farmer",
        card2Title: "Processors & Startups",
        card2Desc: "Source certified raw materials and market your value-added products.",
        card2Action: "Register as a Processor",
        card3Title: "Buyers & Consumers",
        card3Desc: "Buy authentic, healthy millet products directly from the source.",
        card3Action: "Start Shopping",
    },
};

function FarmingQuests() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-new-background">
      <div className="relative flex w-full flex-col items-center justify-start group/design-root overflow-x-hidden">
        <div className="@container w-full max-w-lg">
          <div className="flex flex-col gap-4 px-4 @[480px]:px-0">
            <div className="relative flex flex-col @[480px]:rounded-xl min-h-[500px] bg-[#141711] overflow-hidden">
              <div
                className="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-[#141711] @[480px]:rounded-xl h-[400px]"
                data-alt="An illustrative, almost cartoon-like depiction of a robot or AI assistant helping a farmer with millets."
                style={{
                  backgroundImage:
                    'linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 25%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDlU-K23WOstVOdQLufO3Nc4HRXOg0K99YPH_OD9iIa-nlm8s8QT2j_rO_H-upOxBRJpNH6uiMZWShq1R3DvCQ2xozo--UUunAh9NvHcHyx24i8R9BEmEFtWL6sN82_K-wHvtJddNbuuFS7Yv6j3ligrhQ-IKgv0h1d1yd5HJUWTWZq86pkrunkFrrVD1VbNHYnqttvCCLu7iPZ0OsSt1PsGOSIRnWJiHpCY3PVeegXC9MkoP6CMRmUH41WPg4BdTUUv8IFKPvEE6o")',
                  backgroundPosition: 'center top',
                }}
              >
                <div className="flex p-6">
                  <p className="text-white tracking-tight text-4xl font-bold leading-tight">Your Farming Quests</p>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-full h-full">
                  <div className="yield-location absolute left-[15%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary/70 rounded-full flex items-center justify-center text-white text-xs font-semibold cursor-pointer z-20 pointer-events-auto transition-transform duration-300 active:scale-95 group/location">
                    <span className="text-center">Yield Challenge</span>
                    <div className="absolute inset-0 flex-col items-center justify-center bg-[#2a361e] bg-opacity-90 transition-opacity duration-300 opacity-0 quest-details p-2 text-xs rounded-full scale-0 ease-out">
                      <Image alt="Mini yield prediction graph" className="w-12 h-12 object-contain" width="48" height="48" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR-QMwc_vQFB_AHBVhOnq_jl5oHUCsViXcoG1r1ewK12sEtZnV-bciUrW73BtxOmBmF8hXfiyk3AkCzj8H4WAbcoiGPT1UlO__9PFgFDKk6xr10rIZawzoAguikAh7J7T7uPLCs-00f7jcjJH0oBrCmx5SoRiUiX2kYvRcovMv8_6Ns_yz7CbkAd7Ai7TrruDEjICGw8SyYtWR-hhYZFXg3nO4DdVq0FAolA9fyOUzexF0bbpXLxR4DTjk0wwzZjPRxcJaVjWXFtg" />
                      <p className="text-white mt-1 text-center">Optimal planting times for maximum yield!</p>
                    </div>
                  </div>
                  <div className="market-location absolute left-[70%] top-[40%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary/70 rounded-full flex items-center justify-center text-white text-xs font-semibold cursor-pointer z-20 pointer-events-auto transition-transform duration-300 active:scale-95 group/location">
                    <span className="text-center">Market Quest</span>
                    <div className="absolute inset-0 flex-col items-center justify-center bg-[#2a361e] bg-opacity-90 transition-opacity duration-300 opacity-0 quest-details p-2 text-xs rounded-full scale-0 ease-out">
                      <Image alt="Mini market trend line" className="w-12 h-12 object-contain" width="48" height="48" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL_k0wjlxVcnzqrM5pBCqWM72aqD82_UTnOB-GqLobXhjYP2tD55lZ0sdmj06eJ7Xs1oyQqtk5173D14N2_Lmvc6fM5GQLqEVhmXNxdcZ66eR-6HhMok7jth6k0g98aHSVmP41L_VWsl-goZ8U2jkL1wrnqF7i9gxSC55CyOo1DAndUy0tMISCA8Z5_apBNDRO9JxlXXXz4a364vtW5y_dpK9HMzzJahTaOqcx3jBI-Z3wMMpgq4S1nGCT7hT8Lk8ar52Wu3ZeXHI" />
                      <p className="text-white mt-1 text-center">Predict market shifts for better pricing!</p>
                    </div>
                  </div>
                  <div className="disease-location absolute left-[30%] top-[75%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary/70 rounded-full flex items-center justify-center text-white text-xs font-semibold cursor-pointer z-20 pointer-events-auto transition-transform duration-300 active:scale-95 group/location">
                    <span className="text-center">Disease Dungeon</span>
                    <div className="absolute inset-0 flex-col items-center justify-center bg-[#2a361e] bg-opacity-90 transition-opacity duration-300 opacity-0 quest-details p-2 text-xs rounded-full scale-0 ease-out">
                      <Image alt="Mini disease incidence map" className="w-12 h-12 object-contain" width="48" height="48" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPR7NcpGJed7VbhMo6MxK0O3Dc8SBv-vEFea5bCWBQMuE5lgY6QT9HnQTBqwHnyzKdFeMRIF7d0Z2Qan9htCU2bEv0iNtH6ThCXzeHKhladgoOJLjzCJnRz7QG7_dtIx29-WuGR6-M6IbqM3cKg6OqWL2g-6zeMsPo3czf28rRNGw8e-TFyUNrpm_a0XNJ_PKaMcQLqyVeFjkoxPbbs3uaOS0BgdI8GljKzXGMnvCkdNmloCG-czhzXTkZgg-vEnG51KSdl4l2Pss" />
                      <p className="text-white mt-1 text-center">Identify and conquer common millet diseases!</p>
                    </div>
                  </div>
                  <div className="soil-location absolute left-[85%] top-[65%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary/70 rounded-full flex items-center justify-center text-white text-xs font-semibold cursor-pointer z-20 pointer-events-auto transition-transform duration-300 active:scale-95 group/location">
                    <span className="text-center">Soil Health Quest</span>
                    <div className="absolute inset-0 flex-col items-center justify-center bg-[#2a361e] bg-opacity-90 transition-opacity duration-300 opacity-0 quest-details p-2 text-xs rounded-full scale-0 ease-out">
                      <Image alt="Mini soil health chart" className="w-12 h-12 object-contain" width="48" height="48" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDymHJFSsCqYGm07FursLLKy2eMmLzeh_XPXt9KTJJeLn4d4Oujc-difGNfhDTiz1xQmf8LZhIwwHWFDSfTY_kHaOeIPepseehNWgS4D6uDmXJsi8jL1A2jeBbB8nByYP1fkjZLYPh6YYycxz6Ahj-ef6jpelkb0JMN4Qt0JnQpILWUJFvr8zGPaXUdqgCtEQMWJT_3pia8Abuc43-eFh-DxpsHwsf3HNR2DE1fFaJQR-7kDDJiu-D-D7sz8_VfMCX0n4vI70-6Kn8" />
                      <p className="text-white mt-1 text-center">Unearth the secrets to nutrient-rich soil!</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-foreground text-sm font-normal leading-normal pb-3 pt-1 text-center">                 Embark on farming quests! Get AI-powered disease diagnosis from photos, yield prediction based on data, and market trend analysis for better pricing.             </p>
            </div>
            <div className="flex px-4 py-3 justify-center">
              <Link href="/ai-suggestions" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Start Your Adventure</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { language, translateObject } = useLanguage();
  const [translatedTexts, setTranslatedTexts] = useState(originalTexts);
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    async function handleLanguageChange() {
        if (language === 'en') {
            setTranslatedTexts(originalTexts);
            return;
        }

        setIsTranslating(true);
        try {
            const newTexts = await translateObject(originalTexts, 'English', language);
            setTranslatedTexts(newTexts);

        } catch (error) {
            console.error("Translation failed:", error);
            setTranslatedTexts(originalTexts); // Fallback to original text on error
        } finally {
            setIsTranslating(false);
        }
    }

    handleLanguageChange();

  }, [language, translateObject]);

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero_image');

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
       <HomeHero
        imageUrl={heroImage?.imageUrl}
        title="Connecting Millet Farmers to the Nation"
        description="MilletMitra is a digital marketplace dedicated to millets, bringing together farmers, producers, and consumers on a single, trusted platform."
      />

      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">{isTranslating ? '...' : translatedTexts.sectionWhy.title}</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {isTranslating ? '...' : translatedTexts.sectionWhy.description}
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 mt-12">
            <div className="grid gap-1 text-center p-6 rounded-lg">
              <div className="mx-auto w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">{isTranslating ? '...' : translatedTexts.sectionWhy.feature1Title}</h3>
              <p className="text-sm text-muted-foreground">
                {isTranslating ? '...' : translatedTexts.sectionWhy.feature1Desc}
              </p>
            </div>
            <div className="grid gap-1 text-center p-6 rounded-lg">
              <div className="mx-auto w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4">
                <HeartHandshake className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">{isTranslating ? '...' : translatedTexts.sectionWhy.feature2Title}</h3>
              <p className="text-sm text-muted-foreground">
                {isTranslating ? '...' : translatedTexts.sectionWhy.feature2Desc}
              </p>
            </div>
            <div className="grid gap-1 text-center p-6 rounded-lg">
              <div className="mx-auto w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4">
                <LineChart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">{isTranslating ? '...' : translatedTexts.sectionWhy.feature3Title}</h3>
              <p className="text-sm text-muted-foreground">
                {isTranslating ? '...' : translatedTexts.sectionWhy.feature3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">{isTranslating ? '...' : translatedTexts.sectionProducts.title}</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {isTranslating ? '...' : translatedTexts.sectionProducts.description}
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
              <Link href="/products">{isTranslating ? '...' : translatedTexts.sectionProducts.viewAll}</Link>
            </Button>
          </div>
        </div>
      </section>

      <FarmingQuests />

      <section id="schemes" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <Card className="shadow-md overflow-hidden">
             <CardContent className="p-0">
                <div className="relative w-full">
                  <Image
                    alt="Farmers working in a field, symbolizing government support for agriculture"
                    className="h-64 w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAclrEZL0yuEKYL5dfKvR1IhAZZduy91_gzDySphGAP82Ub1YyFv5uTGbPFoKx8H0I5oj4ZdYjbKGo09yUZ_Imo-h5WU5z5XEyNlyoj4CCcKefCL7hz5xEAMhpl9gc8HK_i6jCE_tq74b7vTIsmzlGJtcUhoJ7JxIjt2MaonfrXnXwQyv7dSh3kjh9ep6fiMhIR_s7s34NfIp2VdSEcbrTb9GnPxWy9aTK-l1qNwSL28eN_7TD6uFM-_9fQKDRpf06z_rtSaxF_Qyk"
                    width={600}
                    height={256}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                    <CardTitle className="text-3xl font-bold text-white tracking-tight">{isTranslating ? '...' : translatedTexts.sectionSchemes.title}</CardTitle>
                    <p className="text-white/80 text-base mt-2 max-w-2xl">{isTranslating ? '...' : translatedTexts.sectionSchemes.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <Button asChild className="w-full h-12 text-base font-bold">
                    <Link href="/schemes">
                      <span className="truncate">{isTranslating ? '...' : translatedTexts.sectionSchemes.exploreAll}</span>
                    </Link>
                  </Button>
                </div>
             </CardContent>
          </Card>
        </div>
      </section>

      <section id="join" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold font-headline tracking-tighter md:text-4xl/tight">{isTranslating ? '...' : translatedTexts.sectionJoin.title}</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {isTranslating ? '...' : translatedTexts.sectionJoin.description}
            </p>
          </div>
          <div className="mx-auto w-full max-w-4xl grid sm:grid-cols-3 gap-6 mt-8">
            <Card className="text-left">
              <CardHeader>
                <TractorIcon className="w-10 h-10 text-primary mb-2" />
                <CardTitle className="font-headline">{isTranslating ? '...' : translatedTexts.sectionJoin.card1Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{isTranslating ? '...' : translatedTexts.sectionJoin.card1Desc}</p>
                <Button variant="link" className="px-0 mt-2" asChild>
                  <Link href="/join-farmer">{isTranslating ? '...' : translatedTexts.sectionJoin.card1Action} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="text-left">
              <CardHeader>
                <span className="material-symbols-outlined w-10 h-10 text-primary mb-2">precision_manufacturing</span>
                <CardTitle className="font-headline">{isTranslating ? '...' : translatedTexts.sectionJoin.card2Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{isTranslating ? '...' : translatedTexts.sectionJoin.card2Desc}</p>
                <Button variant="link" className="px-0 mt-2" asChild>
                  <Link href="/?step=4">{isTranslating ? '...' : translatedTexts.sectionJoin.card2Action} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="text-left">
              <CardHeader>
                <span className="material-symbols-outlined w-10 h-10 text-primary mb-2">shopping_cart</span>
                <CardTitle className="font-headline">{isTranslating ? '...' : translatedTexts.sectionJoin.card3Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{isTranslating ? '...' : translatedTexts.sectionJoin.card3Desc}</p>
                <Button variant="link" className="px-0 mt-2" asChild>
                  <Link href="/products">{isTranslating ? '...' : translatedTexts.sectionJoin.card3Action} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
