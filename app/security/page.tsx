import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/Card';
import { Alert } from '@/components/Alert';
import { ShieldCheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

export default function SecurityPage() {
  return (
    <AppShell>
      <div className="space-y-xl">
        <div className="flex items-center gap-md">
          <div className="bg-primary/10 p-md rounded-lg">
            <ShieldCheckIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-semibold">Security Analytics</h1>
            <p className="text-text-secondary mt-xs">
              Anti-rug pull protection and contract analysis
            </p>
          </div>
        </div>

        <Alert variant="info">
          <p className="font-medium mb-xs">How Security Analysis Works</p>
          <ul className="text-sm space-y-xs list-disc list-inside">
            <li>Automated smart contract scanning for common vulnerabilities</li>
            <li>Ownership privilege analysis (mint, burn, fee changes)</li>
            <li>Liquidity lock verification</li>
            <li>Honeypot detection</li>
            <li>Real-time monitoring of suspicious activities</li>
          </ul>
        </Alert>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          <Card>
            <div className="flex items-start gap-md mb-md">
              <ShieldCheckIcon className="h-6 w-6 text-success flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-xs">Safe Indicators</h3>
                <ul className="text-sm text-text-secondary space-y-xs">
                  <li>✓ Ownership renounced</li>
                  <li>✓ Liquidity locked</li>
                  <li>✓ No mint function</li>
                  <li>✓ Fixed fees</li>
                  <li>✓ Verified contract</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start gap-md mb-md">
              <ExclamationTriangleIcon className="h-6 w-6 text-danger flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-xs">Risk Indicators</h3>
                <ul className="text-sm text-text-secondary space-y-xs">
                  <li>✗ Owner can mint</li>
                  <li>✗ Unlocked liquidity</li>
                  <li>✗ Modifiable fees</li>
                  <li>✗ Honeypot detected</li>
                  <li>✗ Unverified contract</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <h2 className="text-xl font-semibold mb-lg">Recent Security Scans</h2>
          <div className="space-y-md">
            {[
              { name: 'SafeMoon V3', score: 85, status: 'safe' },
              { name: 'DogeCoin BSC', score: 45, status: 'risky' },
              { name: 'MetaVerse Token', score: 92, status: 'safe' },
            ].map((token) => (
              <div
                key={token.name}
                className="bg-bg rounded-lg p-md border border-surface"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{token.name}</h3>
                    <p className="text-sm text-text-secondary">
                      Security Score: {token.score}/100
                    </p>
                  </div>
                  <div className={`px-md py-xs rounded-full text-sm font-medium ${
                    token.status === 'safe' 
                      ? 'bg-success/10 text-success' 
                      : 'bg-danger/10 text-danger'
                  }`}>
                    {token.status === 'safe' ? 'Safe' : 'High Risk'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
