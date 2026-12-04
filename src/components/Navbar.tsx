import { Link, useLocation } from 'react-router-dom';
import { LaunchingBadge } from './ui/LaunchingBadge';

export const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-primary font-headline">
          Cudago
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-on-surface-variant">
          <a href={isHome ? '#safety' : '/#safety'} className="hover:text-primary transition-colors">
            Why Cudago
          </a>
          <a href={isHome ? '#services' : '/#services'} className="hover:text-primary transition-colors">
            Services
          </a>
          <Link to="/partner" className="hover:text-primary transition-colors">
            Partner
          </Link>
          <Link to="/contact" className="hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        <a
          href={isHome ? '#launching-soon' : '/#launching-soon'}
          className="inline-flex rounded-full hover:opacity-90 transition-opacity"
        >
          <LaunchingBadge className="px-4 py-2 bg-primary-fixed/80 border border-primary/15 text-primary text-xs sm:text-sm hover:bg-primary-fixed transition-colors" />
        </a>
      </div>
    </nav>
  );
};
