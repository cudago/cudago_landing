import { Link } from 'react-router-dom';
import { Smartphone } from 'lucide-react';
import { PageLayout } from '../../../components/PageLayout';
import { Button } from '../../../components/ui/Button';
import { LaunchingBadge } from '../../../components/ui/LaunchingBadge';

export const UserAppDownload = () => {
  return (
    <PageLayout title="Cudago App — Launching Soon" subtitle="Our mobile app is being prepared for public release.">
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-6">
          <Smartphone className="text-primary" size={40} />
        </div>
        <LaunchingBadge className="px-4 py-1.5 bg-secondary-fixed/80 border border-secondary/25 text-primary text-sm mb-5" />
        <h3 className="text-2xl font-bold mb-4">App links will be available soon</h3>
        <p className="text-on-surface-variant mb-8 max-w-md mx-auto">
          Google Play and App Store links will be shared here as soon as Cudago launches publicly.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/">
            <Button size="lg">Back to Home</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg">Contact Support</Button>
          </Link>
        </div>
      </div>
    </PageLayout>
  );
};
