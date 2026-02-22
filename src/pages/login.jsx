import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import SuccessPopup from "../components/SuccessPopup";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const navigate = useNavigate();

  // Email regex pattern for validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Password regex - must contain uppercase, lowercase, number, and special character
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must contain uppercase, lowercase, number, and special character";
    }

    // Role validation
    if (!formData.role) {
      newErrors.role = "Please select a role";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSuccessPopupClose = (role) => {
    setShowSuccessPopup(false);
    // Redirect based on role
    if (role === 'admin') navigate('/admin/dashboard');
    else if (role === 'warehouse-manager') navigate('/warehouse-dashboard');
    else if (role === 'dealer') navigate('/dealer-dashboard');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value.trim(),
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoginError("");
    
    if (validateForm()) {
      // Verify credentials against registered users in localStorage
      const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
      
      // Find user with matching email and role
      const user = registeredUsers.find(
        (u) => u.email === formData.email.trim() && u.role === formData.role
      );

      if (!user) {
        // Check if it's a demo user (for testing)
        const demoUsers = [
          { email: "admin@supply.com", password: "Admin@123", role: "admin" },
          { email: "dealer@supply.com", password: "Dealer@123", role: "dealer" },
          { email: "warehouse@supply.com", password: "Manager@123", role: "warehouse-manager" },
        ];

        const demoUser = demoUsers.find(
          (u) => u.email === formData.email.trim() && u.role === formData.role
        );

          if (demoUser && demoUser.password === formData.password) {
            const demoNames = {
              admin: 'Admin Demo',
              dealer: 'Demo Dealer',
              'warehouse-manager': 'Warehouse Manager'
            };
            // Demo login successful
            const loginData = {
              email: formData.email.trim(),
              role: formData.role,
              fullName: demoNames[formData.role] || formData.role,
              loginTime: new Date().toISOString(),
              type: "demo",
            };

          localStorage.setItem("loggedInUser", JSON.stringify(loginData));

          // Store login history
          const loginHistory = JSON.parse(localStorage.getItem("loginHistory") || "[]");
          loginHistory.push(loginData);
          localStorage.setItem("loginHistory", JSON.stringify(loginHistory));

          console.log("Demo login successful:", loginData);
          setShowSuccessPopup(true);
          // Redirect will happen in handleSuccessPopupClose callback
          setTimeout(() => handleSuccessPopupClose(formData.role), 3000);
        } else {
          setLoginError("Invalid email, password, or role. Please check your credentials.");
        }
      } else {
        // User found in registered users - credentials match
        const loginData = {
          email: formData.email.trim(),
          role: formData.role,
          fullName: user.fullName,
          loginTime: new Date().toISOString(),
          type: "registered",
        };

        localStorage.setItem("loggedInUser", JSON.stringify(loginData));

        // Store login history
        const loginHistory = JSON.parse(localStorage.getItem("loginHistory") || "[]");
        loginHistory.push(loginData);
        localStorage.setItem("loginHistory", JSON.stringify(loginHistory));

        console.log("Login successful:", loginData);
        setShowSuccessPopup(true);
        // Redirect will happen in handleSuccessPopupClose callback
        setTimeout(() => handleSuccessPopupClose(formData.role), 3000);
      }
    }
  };

  return (
    <>
      <SuccessPopup 
        isVisible={showSuccessPopup}
        message="Login Successful!"
        subMessage="Redirecting to your dashboard..."
        onClose={() => handleSuccessPopupClose(formData.role)}
        autoCloseTime={3000}
      />
      <div className="relative min-h-screen bg-white overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-teal-300/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 -right-32 w-[500px] h-[500px] bg-purple-300/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-3xl font-bold text-slate-900 text-center">
            Welcome back
          </h2>

          <p className="text-slate-600 text-center mt-2">
            Login to your supply chain dashboard
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            {/* Login Error Message */}
            {loginError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                <p className="text-red-600 text-sm">{loginError}</p>
              </div>
            )}
            {/* Email Field */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${ errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${ errors.password
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Role Selection */}
            <div>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition bg-white ${ errors.role
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              >
                <option value="">Select your role</option>
                <option value="admin">Admin</option>
                <option value="dealer">Dealer</option>
                <option value="warehouse-manager">Warehouse Manager</option>
              </select>
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="rounded"
                />
                Remember me
              </label>

              <span className="text-teal-600 cursor-pointer hover:underline">
                Forgot password?
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white font-semibold
                         bg-gradient-to-r from-teal-500 via-emerald-500 to-purple-500
                         hover:opacity-90 transition"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-slate-600 text-center mt-6">
            Don't have an account?{" "}
            <span className="text-teal-600 font-medium cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
        </div>
      </div>
      </div>
    </>
  );
};

export default Login;
