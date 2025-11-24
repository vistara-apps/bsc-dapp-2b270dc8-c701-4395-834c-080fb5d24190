'use client';

import { Card } from './Card';
import { Button } from './Button';
import { ToggleSwitch } from './ToggleSwitch';
import { useState } from 'react';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/solid';

interface Strategy {
  id: string;
  name: string;
  type: string;
  token: string;
  status: 'active' | 'paused';
  profitLoss: number;
  profitLossPercent: number;
}

export function ActiveStrategies() {
  const [strategies, setStrategies] = useState<Strategy[]>([
    {
      id: '1',
      name: 'CAKE Grid Trading',
      type: 'Grid Trading',
      token: 'CAKE',
      status: 'active',
      profitLoss: 245.50,
      profitLossPercent: 12.3,
    },
    {
      id: '2',
      name: 'BNB DCA Strategy',
      type: 'DCA',
      token: 'BNB',
      status: 'active',
      profitLoss: -23.10,
      profitLossPercent: -1.2,
    },
    {
      id: '3',
      name: 'BUSD Stop Loss',
      type: 'Stop Loss',
      token: 'BUSD',
      status: 'paused',
      profitLoss: 0,
      profitLossPercent: 0,
    },
  ]);

  const toggleStrategy = (id: string) => {
    setStrategies(strategies.map(s => 
      s.id === id 
        ? { ...s, status: s.status === 'active' ? 'paused' as const : 'active' as const }
        : s
    ));
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-lg">
        <h2 className="text-xl font-semibold">Active Strategies</h2>
        <Button variant="primary" size="sm">
          New Strategy
        </Button>
      </div>

      <div className="space-y-md">
        {strategies.map((strategy) => (
          <div
            key={strategy.id}
            className="bg-bg rounded-lg p-md border border-surface"
          >
            <div className="flex items-start justify-between mb-sm">
              <div>
                <h3 className="font-semibold">{strategy.name}</h3>
                <p className="text-sm text-text-secondary">{strategy.type}</p>
              </div>
              <ToggleSwitch
                checked={strategy.status === 'active'}
                onChange={() => toggleStrategy(strategy.id)}
              />
            </div>

            <div className="grid grid-cols-3 gap-md mb-md">
              <div>
                <p className="text-xs text-text-secondary">Token</p>
                <p className="text-sm font-medium">{strategy.token}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">P/L</p>
                <div className="flex items-center gap-xs">
                  {strategy.profitLoss > 0 ? (
                    <ArrowTrendingUpIcon className="h-4 w-4 text-success" />
                  ) : strategy.profitLoss < 0 ? (
                    <ArrowTrendingDownIcon className="h-4 w-4 text-danger" />
                  ) : null}
                  <p className={`text-sm font-medium ${
                    strategy.profitLoss > 0 ? 'text-success' : 
                    strategy.profitLoss < 0 ? 'text-danger' : 
                    'text-text-secondary'
                  }`}>
                    ${Math.abs(strategy.profitLoss).toFixed(2)}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-text-secondary">%</p>
                <p className={`text-sm font-medium ${
                  strategy.profitLossPercent > 0 ? 'text-success' : 
                  strategy.profitLossPercent < 0 ? 'text-danger' : 
                  'text-text-secondary'
                }`}>
                  {strategy.profitLossPercent > 0 ? '+' : ''}
                  {strategy.profitLossPercent.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="flex gap-sm">
              <Button variant="outline" size="sm" className="flex-1">
                Edit
              </Button>
              <Button variant="ghost" size="sm" className="flex-1">
                Details
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
