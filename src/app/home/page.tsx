

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Leaf, LineChart, ShoppingCart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo, TractorIcon } from '@/components/icons';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero_image');

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full pt-12 md:pt-24 lg:pt-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-4">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-accent to-primary">
                  Connecting Millet Farmers to the Nation
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Shree Anna Connect is a digital marketplace dedicated to millets, bringing together farmers, producers, and consumers on a single, trusted platform.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/products">
                    Explore Products
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/join-farmer">Join as a Farmer</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              {heroImage &&
                <Image
                  src={heroImage.imageUrl}
                  alt="Millet field"
                  width={1600}
                  height={900}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              }
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
            </div>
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
                  <Link href="/?step=3">Register as a Processor <ArrowRight className="ml-2 h-4 w-4" /></Link>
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
                  <Link href="/?step=3">Start Shopping <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
