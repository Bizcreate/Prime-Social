// components/nav.tsx
'use client';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export function NavBar() {
  return (
    <div className="flex items-center justify-between py-2">
      <a href="/" className="text-xl font-bold">🛹 SkateTrick</a>
      <nav className="flex items-center gap-3">
        <a className="hover:underline" href="/tricks">Browse</a>
        <a className="hover:underline" href="/upload">Upload</a>
        <a className="hover:underline" href="/health">Health</a>
        <div className="ml-2"><ConnectButton /></div>
      </nav>
    </div>
  );
}
