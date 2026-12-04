import { Apple, ArrowRight, Play, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import cudagoUserHome from '../../images/cudago-user-home.png';

export const LaunchSection = () => {
  const platforms = [
    { name: 'Google Play', icon: <Play size={18} className="text-white" /> },
    { name: 'App Store', icon: <Apple size={20} className="text-white" /> },
  ];

  return (
    <section className="py-24" id="launching-soon">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary-container rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
          <div className="relative z-10 md:w-3/5">
            <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-md border border-white/15 px-4 py-2 rounded-full text-white text-sm font-bold mb-6">
              <Smartphone size={16} />
              <span>LAUNCHING SOON</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The Cudago app is launching soon
            </h2>
            <p className="text-white/85 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
              We are putting the final touches on our mobile experience. Store links for Android and iOS will go live here as soon as we launch.
            </p>

            {/* Non-interactive platform availability status cards */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8" aria-label="Upcoming mobile platforms">
              {platforms.map((platform) => (
                <div
                  key={platform.name}
                  className="inline-flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white select-none"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    {platform.icon}
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-white/70 font-semibold">
                      {platform.name}
                    </div>
                    <div className="text-sm font-bold text-white">
                      Launching Soon
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-semibold">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-white hover:text-secondary-fixed transition-colors group"
              >
                <span>Have questions? Contact us</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/partner"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <span>Partner as a service agency</span>
              </Link>
            </div>
          </div>

          <div className="relative z-10 md:w-2/5 flex justify-center">
            <div className="relative w-64 rounded-[2rem] bg-white p-3 shadow-2xl rotate-3">
              <img
                src={cudagoUserHome}
                alt="Preview of the Cudago mobile app home screen"
                className="w-full rounded-[1.5rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
