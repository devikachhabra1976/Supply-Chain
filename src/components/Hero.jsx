import React from "react";
import {
  ArrowRight,
  BarChart3,
  Package,
  Zap,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      className="relative w-screen overflow-hidden bg-gradient-to-br from-white via-slate-50 to-slate-100"
      aria-label="Hero section"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-teal-300/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 -right-32 w-[500px] h-[500px] bg-purple-300/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Content wrapper */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8">
            {/* Feature pills */}
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-1.5 text-xs font-semibold rounded-full bg-teal-100 text-teal-700">
                Real-time Supply Chain
              </span>
              <span className="px-4 py-1.5 text-xs font-semibold rounded-full bg-purple-100 text-purple-700">
                Multi-Warehouse
              </span>
              <span className="px-4 py-1.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700">
                Zero Stockouts
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight">
              Smart Paint <br />
              Supply Chain for{" "}
              <span className="bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">
                Faster Deliveries
              </span>
              ,{" "}
              <span className="bg-gradient-to-r from-purple-600 to-emerald-600 bg-clip-text text-transparent">
                Balanced Inventory
              </span>
              .
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Modern Colours digitizes paint distribution by connecting
              manufacturers, dealers, and retailers in real-time — reducing dead
              stock, preventing stockouts, and ensuring on-time fulfillment
              across the network.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2">
                Request Demo
                <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </button>

              <button className="px-8 py-4 rounded-xl border border-slate-300 text-slate-900 font-semibold hover:bg-white hover:shadow-md transition">
                Explore Platform
              </button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <TrendingUp className="text-teal-600" size={18} />
                Faster Dispatch
              </div>
              <div className="flex items-center gap-2">
                <Package className="text-purple-600" size={18} />
                Live Inventory
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-emerald-600" size={18} />
                Secure Data
              </div>
              <div className="flex items-center gap-2">
                <Zap className="text-orange-500" size={18} />
                No Setup Cost
              </div>
            </div>
          </div>

          {/* RIGHT DASHBOARD */}
          <div className="relative">
            <div className="relative bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-5 transform hover:-translate-y-2 transition duration-500">

              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Inventory Dashboard
                  </h3>
                  <p className="text-xs text-slate-500">Live Network Status</p>
                </div>
                <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                  ● Live
                </span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <Stat title="Warehouses" value="12" icon={<Package size={14} />} />
                <Stat title="Active Orders" value="847" icon={<Zap size={14} />} />
                <Stat title="Movements" value="342" icon={<BarChart3 size={14} />} />
                <Stat title="On-time" value="98%" trend="↑ 2.3%" />
              </div>

              {/* Progress */}
              <div className="bg-slate-50 rounded-xl p-4 border">
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-medium text-slate-800">
                    Inventory Balance
                  </span>
                  <span className="text-emerald-600 font-semibold">98%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full w-[98%] bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes blob {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(40px,-60px) scale(1.1); }
          66% { transform: translate(-30px,30px) scale(0.9); }
        }
        .animate-blob { animation: blob 9s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  );
};

/* Stat card component (JSX version) */
const Stat = ({ title, value, icon, trend }) => (
  <div className="bg-white rounded-xl p-4 border border-slate-200">
    <div className="flex justify-between items-center mb-1">
      <p className="text-xs text-slate-500 font-medium">{title}</p>
      {icon && <span className="text-slate-500">{icon}</span>}
    </div>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
    {trend && (
      <p className="text-xs text-emerald-600 font-semibold">{trend}</p>
    )}
  </div>
);

export default Hero;
