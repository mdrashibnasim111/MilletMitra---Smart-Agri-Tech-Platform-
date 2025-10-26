

'use client';

import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUser, useFirestore, useDoc, useMemoFirebase, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter, usePathname } from 'next/navigation';
import { ThemeToggle } from '../theme-toggle';
import { useLanguage } from '@/context/language-context';
import { useCart } from '@/context/cart-context';
import { Badge } from '@/components/ui/badge';
import { MobileNav } from './mobile-nav';

function UserNav() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/home');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const getDashboardHref = () => {
    if (!userProfile || !userProfile.role) {
      // If profile is not loaded or has no role, default to a safe page.
      // This can happen briefly during login/logout.
      return "/home";
    }
    const role = userProfile.role as string;
    const roleToPath: Record<string, string> = {
      'admin': '/dashboard',
      'farmer_shg': '/home/farmer',
      'fpo': '/dashboard/fpo',
      'processor_startup': '/home/processor',
      'consumer': '/home/consumer'
    };
    return roleToPath[role] || '/home';
  }

  if (isUserLoading || (user && isProfileLoading)) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }
  
  if (user && userProfile) {
    return (
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <Avatar>
              <AvatarImage src={user.photoURL || `https://picsum.photos/seed/${user.uid}/40/40`} alt={userProfile.name} />
              <AvatarFallback>{userProfile.name?.[0]?.toUpperCase()}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{userProfile.name}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href={getDashboardHref()}>
                <span className="material-symbols-outlined mr-2 h-4 w-4">dashboard</span>
                Dashboard
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span className="material-symbols-outlined mr-2 h-4 w-4">account_circle</span>
            Profile
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <span className="material-symbols-outlined mr-2 h-4 w-4">logout</span>
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  // For Guest Users
  return (
    <div className="flex items-center gap-2">
        <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
        </Button>
        <Button asChild>
            <Link href="/home?step=4">Sign Up</Link>
        </Button>
    </div>
  )
}

export function Header() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const { languages, setLanguage } = useLanguage();
  const { cart } = useCart();


  const handleCartClick = () => {
    if (!user) {
        router.push('/login');
    } else {
        router.push('/checkout');
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-2 md:px-8">
        <MobileNav />
        <div className="mr-4 hidden md:flex">
          <Link href="/home" className="mr-6 flex items-center space-x-2">
            <span className="font-bold font-headline inline-block text-primary">MilletMitra</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/home"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Home
            </Link>
             {user && (
                <Link
                  href="/dashboard"
                  className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                  Dashboard
                </Link>
            )}
            <Link
              href="/products"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Products
            </Link>
             <Link
              href="/ai-suggestions"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              AI Suggestions
            </Link>
            <Link
              href="/translator"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Translator
            </Link>
          </nav>
        </div>
        <div className="flex-1 md:hidden">
          <Link href="/home" className="ml-2 flex items-center space-x-2">
              <span className="font-bold font-headline inline-block text-primary">MilletMitra</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <span className="material-symbols-outlined h-5 w-5">language</span>
                <span className="sr-only">Change language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem key={lang.id} onClick={() => setLanguage(lang.id)}>
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" onClick={handleCartClick} className="relative">
              <span className="material-symbols-outlined h-5 w-5">shopping_cart</span>
               {cart.length > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{cart.reduce((acc, item) => acc + item.quantity, 0)}</Badge>
              )}
              <span className="sr-only">Shopping Cart</span>
          </Button>

          <div className="hidden md:flex">
             <UserNav />
          </div>

        </div>
      </div>
    </header>
  );
}
