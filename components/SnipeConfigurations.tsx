'use client';

import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { ToggleSwitch } from './ToggleSwitch';
import { Alert } from './Alert';
import { useState } from 'react';
import { useB402Payment } from '@/hooks/useB402Payment';
import { useAccount } from 'wagmi';

interface SnipeConfig {
  targetTokenAddress: string;
  purchaseAmountBNB: string;
  slippageTolerance: string;
  maxPriceImpact: string;
  minLiquidity: string;
  enableAntiRug: boolean;
}

export function SnipeConfigurations() {
  const { address } = useAccount();
  const { pay } = useB402Payment();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [config, setConfig] = useState<SnipeConfig>({
    targetTokenAddress: '',
    purchaseAmountBNB: '0.1',
    slippageTolerance: '12',
    maxPriceImpact: '15',
    minLiquidity: '10',
    enableAntiRug: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      // In production, this would save the config to backend
      // For demo, we'll simulate a payment for the snipe service
      await pay({
        amount: '0.001', // Service fee
        recipientAddress: '0xa23beff60ad1b91f35e91476475f9e3eba0897d7', // Service wallet
      });

      setSuccess(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSuccess(false);
        setConfig({
          targetTokenAddress: '',
          purchaseAmountBNB: '0.1',
          slippageTolerance: '12',
          maxPriceImpact: '15',
          minLiquidity: '10',
          enableAntiRug: true,
        });
      }, 3000);
    } catch (error) {
      console.error('Snipe configuration failed:', error);
      alert('Failed to configure snipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold mb-lg">Configure New Snipe</h2>

      {success && (
        <Alert variant="success" className="mb-lg">
          Snipe configured successfully! Monitoring for liquidity addition...
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <Input
            label="Target Token Address (Optional)"
            type="text"
            placeholder="0x..."
            value={config.targetTokenAddress}
            onChange={(e) => setConfig({ ...config, targetTokenAddress: e.target.value })}
            helperText="Leave empty to snipe any new token"
          />

          <Input
            label="Purchase Amount (BNB)"
            type="number"
            step="0.01"
            min="0.01"
            value={config.purchaseAmountBNB}
            onChange={(e) => setConfig({ ...config, purchaseAmountBNB: e.target.value })}
            required
          />

          <Input
            label="Slippage Tolerance (%)"
            type="number"
            step="0.1"
            min="0.1"
            max="100"
            value={config.slippageTolerance}
            onChange={(e) => setConfig({ ...config, slippageTolerance: e.target.value })}
            required
          />

          <Input
            label="Max Price Impact (%)"
            type="number"
            step="0.1"
            min="0.1"
            max="100"
            value={config.maxPriceImpact}
            onChange={(e) => setConfig({ ...config, maxPriceImpact: e.target.value })}
            required
          />

          <Input
            label="Min Liquidity (BNB)"
            type="number"
            step="1"
            min="1"
            value={config.minLiquidity}
            onChange={(e) => setConfig({ ...config, minLiquidity: e.target.value })}
            required
          />

          <div className="flex items-center justify-between bg-bg rounded-lg p-md">
            <div>
              <p className="font-medium mb-xs">Anti-Rug Pull Analysis</p>
              <p className="text-sm text-text-secondary">
                Scan contract before executing
              </p>
            </div>
            <ToggleSwitch
              checked={config.enableAntiRug}
              onChange={(checked) => setConfig({ ...config, enableAntiRug: checked })}
            />
          </div>
        </div>

        <Alert variant="info">
          <p className="font-medium mb-xs">How it works:</p>
          <ul className="text-sm space-y-xs list-disc list-inside">
            <li>Your snipe will activate when liquidity is added to PancakeSwap</li>
            <li>Transaction executes automatically with your configured parameters</li>
            <li>Anti-rug analysis runs before purchase (if enabled)</li>
            <li>Service fee: 0.001 USD1 (gasless via B402)</li>
          </ul>
        </Alert>

        <div className="flex gap-md">
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !address}
            className="flex-1"
          >
            {loading ? 'Configuring...' : 'Deploy Snipe (0.001 USD1)'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setConfig({
              targetTokenAddress: '',
              purchaseAmountBNB: '0.1',
              slippageTolerance: '12',
              maxPriceImpact: '15',
              minLiquidity: '10',
              enableAntiRug: true,
            })}
          >
            Reset
          </Button>
        </div>
      </form>
    </Card>
  );
}
