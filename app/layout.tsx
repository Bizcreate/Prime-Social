// app/layout.tsx
import './globals.css';
import { ReactNode } from 'react';
import { Providers } from '@/components/providers';
import { NavBar } from '@/components/nav';

export const metadata = {
  title: 'SkateTrick Library',
  description: 'Community trick library with Zora + Frames.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100">
        <Providers>
          <div className="mx-auto max-w-5xl px-4 py-6">
            <NavBar />
            <main className="py-6">{children}</main>
            <footer className="py-8 text-center text-sm opacity-60">
              Built for Prime Mates · Zora + Farcaster ready
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
