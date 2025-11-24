import { AppShell } from '@/components/AppShell';
import { TradingStrategies } from '@/components/TradingStrategies';
import { ChartBarIcon } from '@heroicons/react/24/solid';

export default function StrategiesPage() {
  return (
    <AppShell>
      <div className="space-y-xl">
        <div className="flex items-center gap-md">
          <div className="bg-primary/10 p-md rounded-lg">
            <ChartBarIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-semibold">Trading Strategies</h1>
            <p className="text-text-secondary mt-xs">
              Automated trading strategies optimized for Solana DeFi
            </p>
          </div>
        </div>

        <TradingStrategies />
      </div>
    </AppShell>
  );
}
