import React from 'react';
import { Globe, Users, Package, TrendingUp } from 'lucide-react';

const StatsStrip = () => {
  const stats = [
    {
      id: '1',
      stat: 'Multi-region',
      label: 'Visibility across warehouses & dealers',
      icon: 'globe',
    },
    {
      id: '2',
      stat: 'Dealer Network',
      label: 'Ready for distributed operations',
      icon: 'users',
    },
    {
      id: '3',
      stat: 'Order Tracking',
      label: 'End-to-end shipment visibility',
      icon: 'package',
    },
    {
      id: '4',
      stat: 'Real-time',
      label: 'Inventory insights & alerts',
      icon: 'trending',
    },
  ];

  const getIcon = (iconName) => {
    const iconProps = { size: 24, className: 'text-teal-600' };

    switch (iconName) {
      case 'globe':
        return <Globe {...iconProps} aria-hidden="true" />;
      case 'users':
        return <Users {...iconProps} className="text-purple-600" aria-hidden="true" />;
      case 'package':
        return <Package {...iconProps} className="text-coral-500" aria-hidden="true" />;
      case 'trending':
        return <TrendingUp {...iconProps} className="text-emerald-600" aria-hidden="true" />;
      default:
        return null;
    }
  };

  return (
    <section
      className="w-full py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white border-t border-b border-slate-100"
      role="region"
      aria-label="Key statistics and metrics"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="text-center md:text-left group cursor-default"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-center md:justify-start mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {getIcon(stat.icon)}
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
                {stat.stat}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
