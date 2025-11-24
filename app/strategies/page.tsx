import { AppShell } from '@/components/AppShell';
import { ActiveStrategies } from '@/components/ActiveStrategies';
import { Card } from '@/components/Card';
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
            <h1 className="text-4xl font-semibold">Automated Strategies</h1>
            <p className="text-text-secondary mt-xs">
              Deploy and manage your trading strategies
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
          <Card>
            <h3 className="font-semibold mb-sm">Limit Orders</h3>
            <p className="text-sm text-text-secondary">
              Buy/sell at specific price targets
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-sm">Stop Loss</h3>
            <p className="text-sm text-text-secondary">
              Protect profits and limit losses
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-sm">Grid Trading</h3>
            <p className="text-sm text-text-secondary">
              Profit from market volatility
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold mb-sm">DCA</h3>
            <p className="text-sm text-text-secondary">
              Dollar-cost averaging automation
            </p>
          </Card>
        </div>

        <ActiveStrategies />
      </div>
    </AppShell>
  );
}
