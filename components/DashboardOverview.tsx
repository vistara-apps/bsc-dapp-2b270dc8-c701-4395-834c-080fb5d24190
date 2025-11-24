'use client';

import { Card } from './Card';
import { ArrowTrendingUpIcon, BoltIcon, ShieldCheckIcon, ClockIcon } from '@heroicons/react/24/solid';

export function DashboardOverview() {
  const stats = [
    {
      name: 'Total Profit',
      value: '+$12,450',
      change: '+23.5%',
      icon: ArrowTrendingUpIcon,
      trend: 'up' as const,
    },
    {
      name: 'Active Snipes',
      value: '3',
      change: '2 pending',
      icon: BoltIcon,
      trend: 'neutral' as const,
    },
    {
      name: 'Active Strategies',
      value: '8',
      change: '5 profitable',
      icon: ClockIcon,
      trend: 'up' as const,
    },
    {
      name: 'Tokens Scanned',
      value: '1,247',
      change: 'Last 24h',
      icon: ShieldCheckIcon,
      trend: 'neutral' as const,
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-semibold mb-xl">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-xs">{stat.name}</p>
                <p className="text-2xl font-semibold mb-xs">{stat.value}</p>
                <p className={`text-sm ${
                  stat.trend === 'up' ? 'text-success' : 
                  stat.trend === 'down' ? 'text-danger' : 
                  'text-text-secondary'
                }`}>
                  {stat.change}
                </p>
              </div>
              <div className="bg-primary/10 p-sm rounded-lg">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
