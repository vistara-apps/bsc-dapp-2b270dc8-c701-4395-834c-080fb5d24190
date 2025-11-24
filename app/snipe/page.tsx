import { AppShell } from '@/components/AppShell';
import { SnipeEngine } from '@/components/SnipeEngine';
import { Card } from '@/components/Card';
import { BoltIcon, ClockIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';

export default function SnipePage() {
  return (
    <AppShell>
      <div className="space-y-xl">
        <div className="flex items-center gap-md">
          <div className="bg-primary/10 p-md rounded-lg">
            <BoltIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-semibold">Launch Snipe Engine</h1>
            <p className="text-text-secondary mt-xs">
              Automated token sniping on Solana - be first to buy new launches
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <Card>
            <BoltIcon className="h-8 w-8 text-primary mb-md" />
            <h3 className="font-semibold mb-sm">Lightning Fast</h3>
            <p className="text-sm text-text-secondary">
              Execute trades within milliseconds using Solana's high throughput
            </p>
          </Card>
          <Card>
            <ShieldCheckIcon className="h-8 w-8 text-success mb-md" />
            <h3 className="font-semibold mb-sm">Anti-Rug Protection</h3>
            <p className="text-sm text-text-secondary">
              Automatic security analysis before executing snipe orders
            </p>
          </Card>
          <Card>
            <ClockIcon className="h-8 w-8 text-warning mb-md" />
            <h3 className="font-semibold mb-sm">Low Transaction Fees</h3>
            <p className="text-sm text-text-secondary">
              Leverage Solana's ultra-low fees - snipe multiple tokens affordably
            </p>
          </Card>
        </div>

        <SnipeEngine />
      </div>
    </AppShell>
  );
}
