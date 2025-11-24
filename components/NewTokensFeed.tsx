'use client';

import { Card } from './Card';
import { Button } from './Button';
import { Alert } from './Alert';
import { ShieldCheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';
import { formatDistanceToNow } from 'date-fns';

interface TokenAlert {
  id: string;
  tokenAddress: string;
  name: string;
  symbol: string;
  liquidity: string;
  securityScore: number;
  timestamp: Date;
}

export function NewTokensFeed() {
  // Mock data - in production, this would come from real-time monitoring of Raydium/Jupiter
  const tokens: TokenAlert[] = [
    {
      id: '1',
      tokenAddress: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
      name: 'Bonk Inu',
      symbol: 'BONK',
      liquidity: '1,250 SOL',
      securityScore: 85,
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: '2',
      tokenAddress: 'So11111111111111111111111111111111111111112',
      name: 'Wrapped SOL',
      symbol: 'SOL',
      liquidity: '5,450 SOL',
      securityScore: 98,
      timestamp: new Date(Date.now() - 1000 * 60 * 12),
    },
    {
      id: '3',
      tokenAddress: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
      name: 'USD Coin',
      symbol: 'USDC',
      liquidity: '8,320 SOL',
      securityScore: 99,
      timestamp: new Date(Date.now() - 1000 * 60 * 25),
    },
  ];

  return (
    <Card>
      <div className="flex items-center justify-between mb-lg">
        <h2 className="text-xl font-semibold">New Token Discoveries</h2>
        <div className="flex items-center gap-xs">
          <div className="h-2 w-2 bg-success rounded-full animate-pulse" />
          <span className="text-sm text-text-secondary">Live</span>
        </div>
      </div>

      <div className="space-y-md">
        {tokens.map((token) => (
          <div
            key={token.id}
            className="bg-bg rounded-lg p-md border border-surface hover:border-primary/30 transition-smooth"
          >
            <div className="flex items-start justify-between mb-sm">
              <div>
                <h3 className="font-semibold">{token.name}</h3>
                <p className="text-sm text-text-secondary">{token.symbol}</p>
              </div>
              <div className="flex items-center gap-xs">
                {token.securityScore >= 70 ? (
                  <ShieldCheckIcon className="h-5 w-5 text-success" />
                ) : (
                  <ExclamationTriangleIcon className="h-5 w-5 text-warning" />
                )}
                <span className={`text-sm font-medium ${
                  token.securityScore >= 70 ? 'text-success' : 'text-warning'
                }`}>
                  {token.securityScore}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-md mb-md">
              <div>
                <p className="text-xs text-text-secondary">Liquidity</p>
                <p className="text-sm font-medium">{token.liquidity}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Discovered</p>
                <p className="text-sm font-medium">
                  {formatDistanceToNow(token.timestamp, { addSuffix: true })}
                </p>
              </div>
            </div>

            <div className="flex gap-sm">
              <Button variant="primary" size="sm" className="flex-1">
                Snipe Now
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                View Details
              </Button>
            </div>
          </div>
        ))}
      </div>

      {tokens.length === 0 && (
        <Alert variant="info">
          No new tokens detected in the last hour. Monitoring continues...
        </Alert>
      )}
    </Card>
  );
}
