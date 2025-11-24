import { AppShell } from '@/components/AppShell';
import { DashboardOverview } from '@/components/DashboardOverview';
import { NewTokensFeed } from '@/components/NewTokensFeed';
import { ActiveStrategies } from '@/components/ActiveStrategies';
import { SnipeConfigurations } from '@/components/SnipeConfigurations';

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-xl">
        <DashboardOverview />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
          <NewTokensFeed />
          <ActiveStrategies />
        </div>
        
        <SnipeConfigurations />
      </div>
    </AppShell>
  );
}
