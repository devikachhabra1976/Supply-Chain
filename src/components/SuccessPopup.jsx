import React, { useEffect } from "react";
import { CheckCircle } from "lucide-react";

const SuccessPopup = ({ isVisible, message, subMessage, onClose, autoCloseTime = 3000 }) => {
  useEffect(() => {
    if (isVisible && autoCloseTime > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseTime);
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoCloseTime, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm mx-4 transform animate-scaleIn">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-green-400/30 rounded-full blur-xl animate-pulse" />
            <CheckCircle className="w-16 h-16 text-green-500 relative animate-bounce" />
          </div>
        </div>

        {/* Success Message */}
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">
          {message || "Success!"}
        </h2>

        {/* Sub-message */}
        {subMessage && (
          <p className="text-center text-slate-600 mb-6">
            {subMessage}
          </p>
        )}

        {/* Progress Bar */}
        <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden mb-6">
          <div 
            className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-shrink"
            style={{ animation: "shrink 3s linear forwards" }}
          />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 
                     text-white font-semibold hover:opacity-90 transition duration-200"
        >
          Close
        </button>

        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes scaleIn {
            from {
              transform: scale(0.8);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes shrink {
            from {
              width: 100%;
            }
            to {
              width: 0%;
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }

          .animate-scaleIn {
            animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          }

          .animate-shrink {
            animation: shrink 3s linear forwards;
          }
        `}</style>
      </div>
    </div>
  );
};

export default SuccessPopup;
