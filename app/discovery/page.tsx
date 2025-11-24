import { AppShell } from '@/components/AppShell';
import { NewTokensFeed } from '@/components/NewTokensFeed';
import { Card } from '@/components/Card';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';

export default function DiscoveryPage() {
  return (
    <AppShell>
      <div className="space-y-xl">
        <div className="flex items-center gap-md">
          <div className="bg-primary/10 p-md rounded-lg">
            <MagnifyingGlassIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-semibold">Token Discovery</h1>
            <p className="text-text-secondary mt-xs">
              Real-time monitoring of new SPL tokens on Solana
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <Card>
            <h3 className="font-semibold mb-sm">Real-Time Alerts</h3>
            <p className="text-sm text-text-secondary">
              Instant notifications for new token launches
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-sm">Liquidity Tracking</h3>
            <p className="text-sm text-text-secondary">
              Monitor Raydium & Jupiter liquidity additions
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-sm">Early Access</h3>
            <p className="text-sm text-text-secondary">
              Get alpha before the crowd
            </p>
          </Card>
        </div>

        <NewTokensFeed />
      </div>
    </AppShell>
  );
}
