'use client';

import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { ToggleSwitch } from './ToggleSwitch';
import { Alert } from './Alert';
import { BoltIcon, CogIcon } from '@heroicons/react/24/solid';
import { useSolanaWallet } from '@/hooks/useSolanaWallet';

export function SnipeEngine() {
  const { connected } = useSolanaWallet();
  const [config, setConfig] = useState({
    tokenAddress: '',
    buyAmount: '',
    slippage: '5',
    gasPrice: 'auto',
    autoApprove: true,
    antiRug: true,
    minLiquidity: '10',
    maxBuyTax: '10',
    maxSellTax: '10',
  });

  const [isActive, setIsActive] = useState(false);
  const [snipeStatus, setSnipeStatus] = useState<string>('');

  const handleConfigChange = (key: string, value: string | boolean) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const startSnipe = async () => {
    if (!connected) {
      setSnipeStatus('Please connect your wallet first');
      return;
    }

    setIsActive(true);
    setSnipeStatus('Monitoring for liquidity addition...');

    // In production, this would monitor the blockchain for liquidity events
    setTimeout(() => {
      setSnipeStatus('Liquidity detected! Executing buy order...');
      setTimeout(() => {
        setSnipeStatus('✓ Snipe successful! Tokens acquired.');
        setIsActive(false);
      }, 2000);
    }, 5000);
  };

  const stopSnipe = () => {
    setIsActive(false);
    setSnipeStatus('Snipe engine stopped');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
      <Card>
        <div className="flex items-center gap-md mb-lg">
          <BoltIcon className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Snipe Configuration</h2>
        </div>

        <div className="space-y-lg">
          <div>
            <label className="block text-sm font-medium mb-xs">Token Address</label>
            <Input
              placeholder="Enter Solana token address..."
              value={config.tokenAddress}
              onChange={(e) => handleConfigChange('tokenAddress', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-xs">Buy Amount (SOL)</label>
            <Input
              type="number"
              placeholder="0.1"
              value={config.buyAmount}
              onChange={(e) => handleConfigChange('buyAmount', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-xs">Slippage (%)</label>
            <Input
              type="number"
              placeholder="5"
              value={config.slippage}
              onChange={(e) => handleConfigChange('slippage', e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Auto-approve transactions</p>
              <p className="text-sm text-text-secondary">Skip confirmation prompts</p>
            </div>
            <button
              onClick={() => handleConfigChange('autoApprove', !config.autoApprove)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                config.autoApprove ? 'bg-primary' : 'bg-surface'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  config.autoApprove ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Anti-rug protection</p>
              <p className="text-sm text-text-secondary">Analyze before buying</p>
            </div>
            <button
              onClick={() => handleConfigChange('antiRug', !config.antiRug)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                config.antiRug ? 'bg-primary' : 'bg-surface'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  config.antiRug ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-md mb-lg">
          <CogIcon className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Advanced Settings</h2>
        </div>

        <div className="space-y-lg">
          <div>
            <label className="block text-sm font-medium mb-xs">
              Minimum Liquidity (SOL)
            </label>
            <Input
              type="number"
              placeholder="10"
              value={config.minLiquidity}
              onChange={(e) => handleConfigChange('minLiquidity', e.target.value)}
            />
            <p className="text-xs text-text-secondary mt-xs">
              Skip tokens with less liquidity
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-xs">
              Max Buy Tax (%)
            </label>
            <Input
              type="number"
              placeholder="10"
              value={config.maxBuyTax}
              onChange={(e) => handleConfigChange('maxBuyTax', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-xs">
              Max Sell Tax (%)
            </label>
            <Input
              type="number"
              placeholder="10"
              value={config.maxSellTax}
              onChange={(e) => handleConfigChange('maxSellTax', e.target.value)}
            />
          </div>

          {snipeStatus && (
            <Alert variant={snipeStatus.includes('✓') ? 'success' : 'info'}>
              {snipeStatus}
            </Alert>
          )}

          <div className="flex gap-sm">
            {!isActive ? (
              <Button
                variant="primary"
                onClick={startSnipe}
                className="flex-1"
                disabled={!config.tokenAddress || !config.buyAmount || !connected}
              >
                <BoltIcon className="h-5 w-5 mr-xs" />
                Start Snipe Engine
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={stopSnipe}
                className="flex-1"
              >
                Stop Engine
              </Button>
            )}
          </div>

          {!connected && (
            <Alert variant="warning">
              Connect your wallet to use the snipe engine
            </Alert>
          )}
        </div>
      </Card>
    </div>
  );
}
