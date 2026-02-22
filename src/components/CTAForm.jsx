import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';

const CTAForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const userRoles = [
    { id: '1', label: 'Company / Manufacturer', value: 'manufacturer' },
    { id: '2', label: 'Dealer / Distributor', value: 'dealer' },
    { id: '3', label: 'Retailer / Contractor', value: 'retailer' },
    { id: '4', label: 'Operations Manager', value: 'ops-manager' },
    { id: '5', label: 'Other', value: 'other' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);

      setTimeout(() => {
        setFormData({ name: '', email: '', role: '' });
        setIsSubmitted(false);
      }, 3000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="w-full py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
      role="region"
      aria-label="Contact form for demo request"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-20 right-0 w-96 h-96 bg-teal-400 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Headline */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Make every litre count—reduce stockouts and dead stock.
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Join leading paint distributors who are transforming their supply chain with Modern Colours.
          </p>
        </div>

        {/* Form */}
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl shadow-slate-900/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Rajesh Kumar"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg font-medium"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rajesh@colorcraft.com"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg font-medium"
                />
              </div>
            </div>

            {/* Role */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                I am a...
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-slate-300 rounded-lg font-medium"
              >
                <option value="">Select your role</option>
                {userRoles.map((role) => (
                  <option key={role.id} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit / Login */}
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="w-full py-3.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2"
            >
              Sign up
            </button>
          </form>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center shadow-2xl">
            <div className="text-5xl mb-4">✨</div>
            <h3 className="text-2xl font-bold mb-2">Thanks for your interest!</h3>
            <p className="text-slate-600">
              We'll send a demo link to <strong>{formData.email}</strong>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CTAForm;
