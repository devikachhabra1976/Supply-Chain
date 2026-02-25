import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      role: 'Regional Distributor',
      company: 'ColorCraft Distribution',
      quote:
        "Modern Colours reduced our inventory carrying costs by 23% in just three months. We finally have visibility into what's moving and what's sitting idle.",
      avatar: '🎨',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      role: 'Contractor',
      company: 'Premium Interiors',
      quote:
        'The buyer interface is so intuitive. I can browse, check availability at nearby dealers, and place orders in minutes. No more calling around.',
      avatar: '🏗️',
    },
    {
      id: '3',
      name: 'Amit Patel',
      role: 'Operations Manager',
      company: 'Metro Paint Supplies',
      quote:
        'The analytics dashboards saved us from dead stock disasters. We can now identify slow-moving colors early and adjust our strategy before it costs us.',
      avatar: '📊',
    },
  ];

  return (
    <section
      className="w-full py-20 md:py-28 bg-white"
      role="region"
      aria-label="Customer testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Trusted by Paint Professionals
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See how Modern Colours is transforming supply chain efficiency across India.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl p-8 hover:border-slate-300 hover:shadow-lg transition-all duration-300 flex flex-col"
              style={{
                animation: 'slideUp 0.6s ease-out forwards',
                animationDelay: `${index * 0.15}s`,
                opacity: 0,
              }}
            >
              {/* Rating stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-700 font-medium leading-relaxed mb-6 flex-grow italic">
                "{testimonial.quote}"
              </p>

              {/* Author info */}
              <div className="border-t border-slate-200 pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-purple-500 rounded-full flex items-center justify-center text-2xl shadow-md">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-slate-600">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-slate-500">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional trust elements */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-8">
            Join 500+ paint professionals using Modern Colours
          </p>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {[
              { metric: '500+', label: 'Active Users' },
              { metric: '₹2.5Cr', label: 'Value Tracked' },
              { metric: '98%', label: 'On-time Delivery' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-bold text-slate-900 mb-1">
                  {stat.metric}
                </p>
                <p className="text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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

export default Testimonials;
