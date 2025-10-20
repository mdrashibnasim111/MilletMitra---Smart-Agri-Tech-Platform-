
'use client';
import Link from "next/link";

export default function WelcomePage() {
  return (
    <div className="flex h-screen flex-col">
      <header className="p-4">
        <h1 className="text-center text-lg font-bold">Sign Up</h1>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Welcome to Millet Connect</h2>
          <p className="text-base text-foreground/80">
            Let's get you started with connecting to the world of millets.
          </p>
        </div>
      </main>
      <footer className="p-6">
        <div className="flex w-full items-center justify-center gap-2 pb-8">
          <div className="h-2 w-2 rounded-full bg-primary"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
          <div className="h-2 w-2 rounded-full bg-accent"></div>
        </div>
        <Link href="/?step=2" passHref>
            <button className="w-full rounded-lg bg-primary py-3 text-base font-bold text-background">
                Get Started
            </button>
        </Link>
      </footer>
    </div>
  );
}
