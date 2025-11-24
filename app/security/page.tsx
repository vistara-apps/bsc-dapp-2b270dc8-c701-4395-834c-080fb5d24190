import { AppShell } from '@/components/AppShell';
import { TokenSecurityAnalyzer } from '@/components/TokenSecurityAnalyzer';
import { Card } from '@/components/Card';
import { ShieldCheckIcon, ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/solid';

export default function SecurityPage() {
  return (
    <AppShell>
      <div className="space-y-xl">
        <div className="flex items-center gap-md">
          <div className="bg-primary/10 p-md rounded-lg">
            <ShieldCheckIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-semibold">Security Scanner</h1>
            <p className="text-text-secondary mt-xs">
              Comprehensive security analysis for Solana tokens
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <Card>
            <CheckCircleIcon className="h-8 w-8 text-success mb-md" />
            <h3 className="font-semibold mb-sm">Smart Contract Analysis</h3>
            <p className="text-sm text-text-secondary">
              Verify mint authority, freeze authority, and program ownership
            </p>
          </Card>
          <Card>
            <ShieldCheckIcon className="h-8 w-8 text-primary mb-md" />
            <h3 className="font-semibold mb-sm">Liquidity Verification</h3>
            <p className="text-sm text-text-secondary">
              Check liquidity pool locks and holder distribution
            </p>
          </Card>
          <Card>
            <ExclamationTriangleIcon className="h-8 w-8 text-warning mb-md" />
            <h3 className="font-semibold mb-sm">Risk Assessment</h3>
            <p className="text-sm text-text-secondary">
              Real-time risk scores and automated alerts
            </p>
          </Card>
        </div>

        <TokenSecurityAnalyzer />
      </div>
    </AppShell>
  );
}
