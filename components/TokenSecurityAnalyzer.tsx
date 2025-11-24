'use client';

import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { Alert } from './Alert';
import { 
  ShieldCheckIcon, 
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon 
} from '@heroicons/react/24/solid';

interface SecurityCheck {
  name: string;
  status: 'pass' | 'fail' | 'warning';
  description: string;
}

export function TokenSecurityAnalyzer() {
  const [tokenAddress, setTokenAddress] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [securityReport, setSecurityReport] = useState<SecurityCheck[] | null>(null);
  const [overallScore, setOverallScore] = useState<number | null>(null);

  const analyzeToken = async () => {
    if (!tokenAddress) return;

    setIsAnalyzing(true);
    
    // Simulate analysis - in production, this would call real security APIs
    setTimeout(() => {
      const checks: SecurityCheck[] = [
        {
          name: 'Mint Authority',
          status: 'pass',
          description: 'Mint authority is disabled - token supply is fixed',
        },
        {
          name: 'Freeze Authority',
          status: 'pass',
          description: 'Freeze authority is disabled - tokens cannot be frozen',
        },
        {
          name: 'Liquidity Lock',
          status: 'warning',
          description: 'Liquidity pool locked for 30 days',
        },
        {
          name: 'Metadata Verification',
          status: 'pass',
          description: 'Token metadata verified on Metaplex',
        },
        {
          name: 'Holder Distribution',
          status: 'pass',
          description: 'Top 10 holders own <40% of supply',
        },
        {
          name: 'Contract Ownership',
          status: 'pass',
          description: 'Program ownership properly renounced',
        },
      ];

      const passCount = checks.filter(c => c.status === 'pass').length;
      const score = Math.round((passCount / checks.length) * 100);

      setSecurityReport(checks);
      setOverallScore(score);
      setIsAnalyzing(false);
    }, 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getStatusIcon = (status: SecurityCheck['status']) => {
    switch (status) {
      case 'pass':
        return <CheckCircleIcon className="h-5 w-5 text-success" />;
      case 'fail':
        return <XCircleIcon className="h-5 w-5 text-danger" />;
      case 'warning':
        return <ExclamationTriangleIcon className="h-5 w-5 text-warning" />;
    }
  };

  return (
    <Card>
      <div className="flex items-center gap-md mb-lg">
        <ShieldCheckIcon className="h-6 w-6 text-primary" />
        <h2 className="text-xl font-semibold">Token Security Analyzer</h2>
      </div>

      <div className="space-y-lg">
        <div className="flex gap-sm">
          <Input
            placeholder="Enter Solana token address..."
            value={tokenAddress}
            onChange={(e) => setTokenAddress(e.target.value)}
            className="flex-1"
          />
          <Button 
            variant="primary" 
            onClick={analyzeToken}
            disabled={isAnalyzing || !tokenAddress}
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze'}
          </Button>
        </div>

        {overallScore !== null && (
          <div className="bg-bg rounded-lg p-lg border border-surface">
            <div className="flex items-center justify-between mb-md">
              <span className="text-text-secondary">Security Score</span>
              <span className={`text-3xl font-bold ${getScoreColor(overallScore)}`}>
                {overallScore}/100
              </span>
            </div>
            <div className="w-full bg-surface rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  overallScore >= 80 ? 'bg-success' :
                  overallScore >= 60 ? 'bg-warning' : 'bg-danger'
                }`}
                style={{ width: `${overallScore}%` }}
              />
            </div>
          </div>
        )}

        {securityReport && (
          <div className="space-y-sm">
            <h3 className="font-semibold mb-md">Security Checks</h3>
            {securityReport.map((check, index) => (
              <div
                key={index}
                className="bg-bg rounded-lg p-md border border-surface"
              >
                <div className="flex items-start gap-md">
                  {getStatusIcon(check.status)}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-xs">
                      <h4 className="font-medium">{check.name}</h4>
                      <span className={`text-sm font-medium ${
                        check.status === 'pass' ? 'text-success' :
                        check.status === 'fail' ? 'text-danger' : 'text-warning'
                      }`}>
                        {check.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary">{check.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!securityReport && !isAnalyzing && (
          <Alert variant="info">
            Enter a Solana token address to analyze its security features
          </Alert>
        )}
      </div>
    </Card>
  );
}
