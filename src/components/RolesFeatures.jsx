import React, { useState } from "react";
import { BarChart3, ShoppingCart, Eye } from "lucide-react";

const RoleFeatures = () => {
  const [selectedRole, setSelectedRole] = useState("admin");

  const features = {
    admin: {
      id: "admin",
      title: "Admin Panel",
      description: "For Company Operations & Leadership",
      icon: "chart",
      color: "teal",
      features: [
        "Monitor inventory across warehouses & dealers",
        "Track movement: manufacturing → warehouse → dealer → customer",
        "Identify fast/slow/dead stock patterns",
        "Sales dashboards & shortage alerts",
      ],
    },
    dealer: {
      id: "dealer",
      title: "Dealer Portal",
      description: "For Distributors & Wholesalers",
      icon: "cart",
      color: "purple",
      features: [
        "View SKUs, pricing & seasonal schemes",
        "Place orders & track delivery status",
        "Manage local inventory & sales history",
        "Receive low-stock alerts automatically",
      ],
    },
    buyer: {
      id: "buyer",
      title: "Buyer Interface",
      description: "For Contractors, Retailers & End Customers",
      icon: "eye",
      color: "coral",
      features: [
        "Browse paint shades, finishes & specifications",
        "Check real-time availability by location",
        "Place requests via nearby dealers",
        "Track delivery ETA & order status",
      ],
    },
  };

  const currentFeature = features[selectedRole];

  const getIcon = (iconName, size = 26) => {
    switch (iconName) {
      case "chart":
        return <BarChart3 size={size} />;
      case "cart":
        return <ShoppingCart size={size} />;
      case "eye":
        return <Eye size={size} />;
      default:
        return null;
    }
  };

  const colors = {
    teal: {
      bg: "bg-teal-600",
      light: "bg-teal-50",
      ring: "ring-teal-500/30",
    },
    purple: {
      bg: "bg-purple-600",
      light: "bg-purple-50",
      ring: "ring-purple-500/30",
    },
    coral: {
      bg: "bg-coral-500",
      light: "bg-coral-50",
      ring: "ring-coral-500/30",
    },
  };

  const color = colors[currentFeature.color];

  return (
    <section className="relative overflow-hidden py-24 bg-white">
      {/* 🌈 Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-teal-300/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 -right-32 w-[500px] h-[500px] bg-purple-300/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Designed for Every Role
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Three integrated platforms, one unified supply chain.
          </p>
        </div>

        {/* 🧱 Role Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {Object.entries(features).map(([key, role]) => {
            const roleColor = colors[role.color];
            const active = selectedRole === key;

            return (
              <button
                key={key}
                onClick={() => setSelectedRole(key)}
                className={`
                  relative p-6 rounded-2xl border transition-all text-left
                  ${
                    active
                      ? `${roleColor.light} ring-2 ${roleColor.ring} shadow-xl`
                      : "bg-white border-slate-200 hover:shadow-lg hover:-translate-y-1"
                  }
                `}
              >
                <div
                  className={`w-12 h-12 ${roleColor.bg} rounded-xl flex items-center justify-center text-white mb-4`}
                >
                  {getIcon(role.icon)}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {role.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {role.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* 📋 Feature Details */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left card */}
          <div className={`${color.light} rounded-2xl p-8 flex flex-col`}>
            <div
              className={`w-14 h-14 ${color.bg} rounded-xl flex items-center justify-center text-white mb-6`}
            >
              {getIcon(currentFeature.icon, 28)}
            </div>

            <h3 className="text-2xl font-bold mb-2">
              {currentFeature.title}
            </h3>
            <p className="text-slate-600 mb-6 text-sm">
              {currentFeature.description}
            </p>

            <button
              className={`mt-auto ${color.bg} text-white px-6 py-3 rounded-lg font-medium hover:shadow-xl transition`}
            >
              Learn More
            </button>
          </div>

          {/* Right list */}
          <div className="lg:col-span-2 space-y-4">
            {currentFeature.features.map((item, i) => (
              <div
                key={i}
                className="group p-6 bg-white border border-slate-200 rounded-xl hover:shadow-lg transition"
              >
                <div className="flex gap-4">
                  <div
                    className={`w-10 h-10 ${color.bg} text-white rounded-lg flex items-center justify-center group-hover:scale-110 transition`}
                  >
                    ✓
                  </div>
                  <p className="font-semibold text-slate-900 pt-1">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blob animation */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        .animate-blob {
          animation: blob 12s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default RoleFeatures;
