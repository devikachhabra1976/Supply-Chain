import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import SuccessPopup from "../components/SuccessPopup";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    role: "",
    businessName: "",
    shopAddress: "",
    warehouseLocation: "",
    employeeId: "",
  });

  const [errors, setErrors] = useState({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const navigate = useNavigate();

  // Email regex pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Password regex - must contain uppercase, lowercase, number, and special character
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  // Mobile number regex - exactly 10 digits
  const mobileRegex = /^\d{10}$/;

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    // Mobile number validation
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile Number is required";
    } else if (!mobileRegex.test(formData.mobileNumber.trim())) {
      newErrors.mobileNumber = "Mobile Number must be exactly 10 digits";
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

    // Confirm Password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Role validation
    if (!formData.role) {
      newErrors.role = "Please select a role";
    }

    // Conditional validations based on role
    if (formData.role === "dealer") {
      if (!formData.businessName.trim()) {
        newErrors.businessName = "Business Name is required";
      }
      if (!formData.shopAddress.trim()) {
        newErrors.shopAddress = "Shop Address is required";
      }
    }

    if (formData.role === "warehouse-manager") {
      if (!formData.warehouseLocation.trim()) {
        newErrors.warehouseLocation = "Warehouse Location is required";
      }
      if (!formData.employeeId.trim()) {
        newErrors.employeeId = "Employee ID is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value.trim(),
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
    if (validateForm()) {
      // Store user data in localStorage
      const userData = {
        id: Date.now(), // Unique ID for each registration
        fullName: formData.fullName,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
        role: formData.role,
        ...(formData.role === "dealer" && {
          businessName: formData.businessName,
          shopAddress: formData.shopAddress,
        }),
        ...(formData.role === "warehouse-manager" && {
          warehouseLocation: formData.warehouseLocation,
          employeeId: formData.employeeId,
        }),
        registeredAt: new Date().toISOString(),
      };

      // Get existing users from localStorage
      const existingUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
      
      // Add new user to the list
      existingUsers.push(userData);
      
      // Store updated list
      localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

      // Also store the current user
      localStorage.setItem("registeredUser", JSON.stringify(userData));

      console.log("User registered successfully:", userData);
      setShowSuccessPopup(true);
      // Redirect will happen in popup close handler
      setTimeout(() => {
        setShowSuccessPopup(false);
        navigate('/');
      }, 3000);
    }
  };

  return (
    <>
      <SuccessPopup 
        isVisible={showSuccessPopup}
        message="Signup Successful!"
        subMessage="Your account has been created. Redirecting..."
        onClose={() => navigate('/')}
        autoCloseTime={3000}
      />
      <div className="relative min-h-screen bg-white overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-teal-300/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 -right-32 w-[500px] h-[500px] bg-purple-300/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Signup Card */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-3xl font-bold text-slate-900 text-center">
            Create your account
          </h2>

          <p className="text-slate-600 text-center mt-2">
            Start managing inventory smarter & faster
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            {/* Full Name Field */}
            <div>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                  errors.fullName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Mobile Number Field */}
            <div>
              <input
                type="tel"
                name="mobileNumber"
                placeholder="Mobile Number (10 digits)"
                value={formData.mobileNumber}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                  errors.mobileNumber
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              />
              {errors.mobileNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.mobileNumber}</p>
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
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                  errors.password
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                  errors.confirmPassword
                    ? "border-red-500 focus:ring-red-500"
                    : "border-slate-300 focus:ring-teal-500"
                }`}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Role Selection */}
            <div>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition bg-white ${
                  errors.role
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

            {/* Conditional Fields for Dealer */}
            {formData.role === "dealer" && (
              <>
                <div>
                  <input
                    type="text"
                    name="businessName"
                    placeholder="Business Name"
                    value={formData.businessName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                      errors.businessName
                        ? "border-red-500 focus:ring-red-500"
                        : "border-slate-300 focus:ring-teal-500"
                    }`}
                  />
                  {errors.businessName && (
                    <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    name="shopAddress"
                    placeholder="Shop Address"
                    value={formData.shopAddress}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                      errors.shopAddress
                        ? "border-red-500 focus:ring-red-500"
                        : "border-slate-300 focus:ring-teal-500"
                    }`}
                  />
                  {errors.shopAddress && (
                    <p className="text-red-500 text-sm mt-1">{errors.shopAddress}</p>
                  )}
                </div>
              </>
            )}

            {/* Conditional Fields for Warehouse Manager */}
            {formData.role === "warehouse-manager" && (
              <>
                <div>
                  <input
                    type="text"
                    name="warehouseLocation"
                    placeholder="Warehouse Location"
                    value={formData.warehouseLocation}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                      errors.warehouseLocation
                        ? "border-red-500 focus:ring-red-500"
                        : "border-slate-300 focus:ring-teal-500"
                    }`}
                  />
                  {errors.warehouseLocation && (
                    <p className="text-red-500 text-sm mt-1">{errors.warehouseLocation}</p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    name="employeeId"
                    placeholder="Employee ID"
                    value={formData.employeeId}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
                      errors.employeeId
                        ? "border-red-500 focus:ring-red-500"
                        : "border-slate-300 focus:ring-teal-500"
                    }`}
                  />
                  {errors.employeeId && (
                    <p className="text-red-500 text-sm mt-1">{errors.employeeId}</p>
                  )}
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white font-semibold
                         bg-gradient-to-r from-teal-500 via-emerald-500 to-purple-500
                         hover:opacity-90 transition"
            >
              Sign Up
            </button>
          </form>

          <p className="text-sm text-slate-600 text-center mt-6">
            Already have an account?{" "}
            <span
              className="text-teal-600 font-medium cursor-pointer hover:underline"
              onClick={() => navigate('/login')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate('/login')}
            >
              Login
            </span>
          </p>
        </div>
      </div>
      </div>
    </>
  );
};

export default Signup;
