import React from 'react';
import {
  Eye,
  ShoppingCart,
  Users,
  Package,
  BarChart3,
  Bell,
} from 'lucide-react';

const ModulesGrid = () => {
  const modules = [
    {
      id: '1',
      title: 'Inventory Visibility',
      description:
        'Real-time view of stock levels across all warehouses and dealer networks.',
      icon: 'eye',
    },
    {
      id: '2',
      title: 'Order Management',
      description:
        'Create, track, and fulfill orders from manufacturers through to end customers.',
      icon: 'cart',
    },
    {
      id: '3',
      title: 'Dealer Network',
      description:
        'Manage relationships and workflows with multiple distributors and wholesalers.',
      icon: 'users',
    },
    {
      id: '4',
      title: 'Stock Movement',
      description:
        'Track product journey from manufacturing to warehouse, dealer, and customer.',
      icon: 'package',
    },
    {
      id: '5',
      title: 'Analytics Dashboards',
      description:
        'Visualize trends, identify bottlenecks, and make data-driven supply chain decisions.',
      icon: 'chart',
    },
    {
      id: '6',
      title: 'Alerts & Rules',
      description:
        'Automated notifications for low stock, excess inventory, and order milestones.',
      icon: 'bell',
    },
  ];

  const getIcon = (iconName, color) => {
    const baseProps = { size: 28, 'aria-hidden': 'true', className: color };

    switch (iconName) {
      case 'eye':
        return <Eye {...baseProps} />;
      case 'cart':
        return <ShoppingCart {...baseProps} />;
      case 'users':
        return <Users {...baseProps} />;
      case 'package':
        return <Package {...baseProps} />;
      case 'chart':
        return <BarChart3 {...baseProps} />;
      case 'bell':
        return <Bell {...baseProps} />;
      default:
        return null;
    }
  };

  const colors = [
    'text-teal-600',
    'text-purple-600',
    'text-coral-500',
    'text-emerald-600',
    'text-blue-600',
    'text-indigo-600',
  ];

  return (
    <section
      id="modules"
      className="w-full py-20 md:py-28 bg-white"
      role="region"
      aria-label="Platform modules and capabilities"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Platform Capabilities
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Complete modules designed to handle every aspect of paint supply chain management.
          </p>
        </div>

        {/* Modules grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => (
            <div
              key={module.id}
              className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl p-8 hover:border-slate-300 hover:shadow-lg transition-all duration-300 group cursor-default"
              style={{
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
            >
              {/* Icon */}
              <div className="mb-6 inline-flex p-4 bg-white border-2 border-slate-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                {getIcon(module.icon, colors[index])}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {module.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 text-sm leading-relaxed">
                {module.description}
              </p>

              {/* Hover indicator */}
              <div className="mt-6 text-slate-400 group-hover:text-slate-900 transition-colors">
                <span className="inline-flex items-center gap-2 text-sm font-medium">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default ModulesGrid;
