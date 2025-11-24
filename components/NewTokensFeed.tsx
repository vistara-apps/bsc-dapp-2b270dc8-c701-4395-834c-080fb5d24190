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
  // Mock data - in production, this would come from real-time monitoring
  const tokens: TokenAlert[] = [
    {
      id: '1',
      tokenAddress: '0x1234...5678',
      name: 'SafeMoon V3',
      symbol: 'SAFEV3',
      liquidity: '125 BNB',
      securityScore: 85,
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: '2',
      tokenAddress: '0x8765...4321',
      name: 'DogeCoin BSC',
      symbol: 'DOGEBSC',
      liquidity: '45 BNB',
      securityScore: 45,
      timestamp: new Date(Date.now() - 1000 * 60 * 12),
    },
    {
      id: '3',
      tokenAddress: '0xabcd...efgh',
      name: 'MetaVerse Token',
      symbol: 'META',
      liquidity: '320 BNB',
      securityScore: 92,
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
