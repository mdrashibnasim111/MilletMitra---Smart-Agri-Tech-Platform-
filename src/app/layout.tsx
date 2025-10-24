
import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/context/language-context';
import { CartProvider } from '@/context/cart-context';
import { ShippingProvider } from '@/context/shipping-context';
import { PaymentProvider } from '@/context/payment-context';

export const metadata: Metadata = {
  title: 'Millet Connect',
  description: 'Connecting Farmers, SHGs, FPOs, Processors, and Consumers',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;700;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body className={cn('min-h-screen bg-background font-display antialiased')}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <LanguageProvider>
              <CartProvider>
                <ShippingProvider>
                  <PaymentProvider>
                    <div className="relative flex min-h-screen flex-col">
                      <main className="flex-1">{children}</main>
                    </div>
                    <Toaster />
                  </PaymentProvider>
                </ShippingProvider>
              </CartProvider>
            </LanguageProvider>
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
