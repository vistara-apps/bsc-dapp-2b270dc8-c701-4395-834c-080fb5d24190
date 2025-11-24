import { AppShell } from '@/components/AppShell';
import { SnipeConfigurations } from '@/components/SnipeConfigurations';
import { Card } from '@/components/Card';
import { BoltIcon } from '@heroicons/react/24/solid';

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
              Configure automated buy orders for new token launches
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <Card>
            <h3 className="font-semibold mb-sm">Lightning Fast</h3>
            <p className="text-sm text-text-secondary">
              Execute trades within milliseconds of liquidity addition
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-sm">Anti-Rug Protection</h3>
            <p className="text-sm text-text-secondary">
              Automatic contract analysis before purchase
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-sm">Zero Gas Fees</h3>
            <p className="text-sm text-text-secondary">
              Powered by B402 gasless payments on BSC
            </p>
          </Card>
        </div>

        <SnipeConfigurations />
      </div>
    </AppShell>
  );
}
