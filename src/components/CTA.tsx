import { Button } from './ui/Button';
import { LaunchingBadge } from './ui/LaunchingBadge';
import { Link } from 'react-router-dom';

export const CTA = () => {
  return (
    <section className="py-24 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <LaunchingBadge className="px-4 py-1.5 bg-secondary-fixed/80 border border-secondary/25 text-primary text-sm mb-6" />
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
          Cudago is getting ready for launch
        </h2>
        <p className="text-xl text-on-surface-variant mb-12">
          We are building a simpler way to book trusted home services from your phone.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <Link to="/partner">
            <Button size="xl">Partner With Us</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="xl">Contact Support</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
