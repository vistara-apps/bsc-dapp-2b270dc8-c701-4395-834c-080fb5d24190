'use client';

import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { 
  ChartBarIcon, 
  ArrowTrendingUpIcon,
  BoltIcon,
  ClockIcon 
} from '@heroicons/react/24/solid';

interface Strategy {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  enabled: boolean;
  profit: string;
  trades: number;
  winRate: number;
}

export function TradingStrategies() {
  const [strategies, setStrategies] = useState<Strategy[]>([
    {
      id: '1',
      name: 'DCA (Dollar Cost Average)',
      description: 'Automatically buy tokens at regular intervals',
      icon: ClockIcon,
      enabled: true,
      profit: '+$1,234',
      trades: 45,
      winRate: 78,
    },
    {
      id: '2',
      name: 'Momentum Trading',
      description: 'Buy trending tokens with high volume',
      icon: ArrowTrendingUpIcon,
      enabled: true,
      profit: '+$3,456',
      trades: 23,
      winRate: 85,
    },
    {
      id: '3',
      name: 'Scalping',
      description: 'Quick trades for small profits',
      icon: BoltIcon,
      enabled: false,
      profit: '+$567',
      trades: 156,
      winRate: 65,
    },
    {
      id: '4',
      name: 'Arbitrage',
      description: 'Exploit price differences across DEXs',
      icon: ChartBarIcon,
      enabled: false,
      profit: '+$890',
      trades: 12,
      winRate: 92,
    },
  ]);

  const toggleStrategy = (id: string) => {
    setStrategies(prev =>
      prev.map(strategy =>
        strategy.id === id
          ? { ...strategy, enabled: !strategy.enabled }
          : strategy
      )
    );
  };

  const getWinRateColor = (winRate: number) => {
    if (winRate >= 80) return 'text-success';
    if (winRate >= 60) return 'text-warning';
    return 'text-text-secondary';
  };

  return (
    <div className="space-y-xl">
      <div>
        <h2 className="text-2xl font-semibold mb-sm">Trading Strategies</h2>
        <p className="text-text-secondary">
          Automated strategies to maximize your trading performance on Solana
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {strategies.map((strategy) => (
          <Card key={strategy.id}>
            <div className="flex items-start justify-between mb-md">
              <div className="flex items-start gap-md">
                <div className="bg-primary/10 p-sm rounded-lg">
                  <strategy.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-xs">{strategy.name}</h3>
                  <p className="text-sm text-text-secondary">
                    {strategy.description}
                  </p>
                </div>
              </div>
              <button
                onClick={() => toggleStrategy(strategy.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  strategy.enabled ? 'bg-primary' : 'bg-surface'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    strategy.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {strategy.enabled && (
              <div className="bg-bg rounded-lg p-md mt-md">
                <div className="grid grid-cols-3 gap-md">
                  <div>
                    <p className="text-xs text-text-secondary mb-xs">Profit</p>
                    <p className="font-semibold text-success">{strategy.profit}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary mb-xs">Trades</p>
                    <p className="font-semibold">{strategy.trades}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary mb-xs">Win Rate</p>
                    <p className={`font-semibold ${getWinRateColor(strategy.winRate)}`}>
                      {strategy.winRate}%
                    </p>
                  </div>
                </div>
              </div>
            )}

            {strategy.enabled && (
              <div className="mt-md">
                <Button variant="outline" size="sm" className="w-full">
                  Configure Strategy
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="font-semibold mb-md">Strategy Performance Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
          <div>
            <p className="text-sm text-text-secondary mb-xs">Total Profit</p>
            <p className="text-2xl font-semibold text-success">+$6,147</p>
          </div>
          <div>
            <p className="text-sm text-text-secondary mb-xs">Active Strategies</p>
            <p className="text-2xl font-semibold">
              {strategies.filter(s => s.enabled).length}
            </p>
          </div>
          <div>
            <p className="text-sm text-text-secondary mb-xs">Total Trades</p>
            <p className="text-2xl font-semibold">236</p>
          </div>
          <div>
            <p className="text-sm text-text-secondary mb-xs">Avg Win Rate</p>
            <p className="text-2xl font-semibold text-success">80%</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
