'use client';

import { ReactNode, useState } from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { 
  ChartBarIcon, 
  BoltIcon, 
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/solid';
import Link from 'next/link';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'minimal';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/', icon: ChartBarIcon },
    { name: 'Snipe Engine', href: '/snipe', icon: BoltIcon },
    { name: 'Strategies', href: '/strategies', icon: ChartBarIcon },
    { name: 'Token Discovery', href: '/discovery', icon: MagnifyingGlassIcon },
    { name: 'Security', href: '/security', icon: ShieldCheckIcon },
  ];

  if (variant === 'minimal') {
    return (
      <div className="min-h-screen bg-bg">
        <header className="border-b border-surface">
          <div className="max-w-7xl mx-auto px-6 py-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-sm">
                <BoltIcon className="h-8 w-8 text-primary" />
                <span className="text-2xl font-semibold">SolanaBot</span>
              </div>
              <WalletMultiButton />
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-6 py-xl">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile menu */}
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-surface shadow-card">
          <div className="flex items-center justify-between p-md border-b border-bg">
            <div className="flex items-center gap-sm">
              <BoltIcon className="h-6 w-6 text-primary" />
              <span className="text-xl font-semibold">SolanaBot</span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)}>
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <nav className="p-md space-y-sm">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-md px-md py-sm rounded-md hover:bg-bg transition-smooth"
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5 text-primary" />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-surface border-r border-bg overflow-y-auto">
          <div className="flex items-center gap-sm p-xl border-b border-bg">
            <BoltIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-semibold">SolanaBot</span>
          </div>
          <nav className="flex-1 p-md space-y-sm">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-md px-md py-sm rounded-md hover:bg-bg transition-smooth"
              >
                <item.icon className="h-5 w-5 text-primary" />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
          <div className="p-md border-t border-bg">
            <div className="bg-bg rounded-lg p-md">
              <p className="text-sm text-text-secondary mb-sm">Subscription</p>
              <p className="text-lg font-semibold text-primary">Pro Plan</p>
              <p className="text-xs text-text-secondary mt-xs">Renews in 23 days</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur border-b border-bg">
          <div className="px-6 py-md">
            <div className="flex items-center justify-between">
              <button
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
              <div className="flex-1 lg:flex-none" />
              <WalletMultiButton />
            </div>
          </div>
        </header>

        <main className="px-6 py-xl">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
