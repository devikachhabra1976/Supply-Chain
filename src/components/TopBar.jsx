import React from "react";
import { Zap } from "lucide-react";

const TopBar = () => {
  return (
    <div
      role="banner"
      aria-label="Platform status announcement"
      className="
        w-full
        border-b border-slate-900/10
        bg-slate-950/95
        backdrop-blur-md
      "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-9 items-center justify-center gap-2">
          <Zap
            size={14}
            className="text-teal-400"
            aria-hidden="true"
          />

          <p className="text-xs sm:text-sm font-medium text-slate-200 tracking-wide">
            Real-time inventory visibility across dealers &amp; warehouses
          </p>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
