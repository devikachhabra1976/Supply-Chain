import React from 'react';
import { Factory, Warehouse, ShoppingBag, Truck } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      id: '1',
      step: 1,
      title: 'Company Publishes Inventory',
      description:
        'Manufacturers & wholesalers upload real-time inventory, pricing, and seasonal schemes to the platform.',
      icon: 'factory',
    },
    {
      id: '2',
      step: 2,
      title: 'Dealers Manage Stock',
      description:
        'Distributors view available stock, manage local inventory, and place orders with optimized pricing.',
      icon: 'warehouse',
    },
    {
      id: '3',
      step: 3,
      title: 'Buyers Request Paints',
      description:
        'Contractors & retailers browse colors, check availability, and place requests via their nearest dealer.',
      icon: 'bag',
    },
    {
      id: '4',
      step: 4,
      title: 'Orders Tracked End-to-End',
      description:
        'Real-time tracking from warehouse pickup through delivery, with automated status updates.',
      icon: 'truck',
    },
  ];

  const getIcon = (iconName) => {
    const baseProps = { size: 28, 'aria-hidden': 'true' };
    const colors = [
      'text-teal-600',
      'text-purple-600',
      'text-coral-500',
      'text-emerald-600',
    ];

    switch (iconName) {
      case 'factory':
        return <Factory {...baseProps} className={colors[0]} />;
      case 'warehouse':
        return <Warehouse {...baseProps} className={colors[1]} />;
      case 'bag':
        return <ShoppingBag {...baseProps} className={colors[2]} />;
      case 'truck':
        return <Truck {...baseProps} className={colors[3]} />;
      default:
        return null;
    }
  };

  return (
    <section
      id="how-it-works"
      className="w-full py-20 md:py-28 bg-gradient-to-b from-white to-slate-50"
      role="region"
      aria-label="How Modern Colours works"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A seamless workflow connecting manufacturers, dealers, and buyers in one platform.
          </p>
        </div>

        {/* Timeline steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Connecting line (lg+) */}
              {index < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-16 h-1 bg-gradient-to-r from-slate-200 to-transparent"
                  style={{
                    width: 'calc(100% + 2rem)',
                    left: 'calc(100% + 1rem)',
                  }}
                />
              )}

              {/* Card */}
              <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                {/* Step number */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center font-bold text-slate-900 text-lg">
                    {step.step}
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-6 h-10 flex items-center">
                  {getIcon(step.icon)}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6">
            Ready to streamline your paint supply chain?
          </p>
          <button
            className="px-8 py-3.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-teal-500/40 transition-all duration-300 active:scale-95"
          >
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
