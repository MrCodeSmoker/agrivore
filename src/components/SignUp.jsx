import React, { useState } from 'react';
import { Sprout, ShoppingCart, User, Mail, Phone, MapPin, Lock, CheckCircle2 } from 'lucide-react';

const SignUp = ({ onNavigate }) => {
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    confirmPassword: '',
    acres: ''
  });
  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(0);
  const [titleClicks, setTitleClicks] = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);

  const handleTitleClick = () => {
    setTitleClicks(prev => {
      const next = prev + 1;
      if (next >= 3) {
        setShowAdmin(true);
        alert('Secret Admin Portal unlocked!');
        return 0;
      }
      return next;
    });
  };

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      password: '',
      confirmPassword: '',
      acres: ''
    });
    setErrors({});
    setOtpSent(false);
    setOtpVerified(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const startOtpTimer = () => {
    setTimer(30);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendOtp = () => {
    if (!formData.phone || formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) {
      setErrors((prev) => ({ ...prev, phone: 'Please enter a valid 10-digit phone number' }));
      return;
    }
    setOtpSent(true);
    setOtpError('');
    startOtpTimer();
    alert('Mock OTP sent to: +91 ' + formData.phone + ' (Use code: 1234)');
  };

  const handleVerifyOtp = () => {
    if (otpCode === '1234') {
      setOtpVerified(true);
      setOtpError('');
      alert('Phone number verified successfully!');
    } else {
      setOtpError('Invalid OTP code. Please try again.');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.length !== 10) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }
    if (!otpVerified) {
      newErrors.phone = 'Please verify your phone number with OTP first';
    }
    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (role === 'farmer' && !formData.acres) {
      newErrors.acres = 'Land area is required';
    } else if (role === 'farmer' && isNaN(formData.acres)) {
      newErrors.acres = 'Land area must be a numeric value';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [serverError, setServerError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (validateForm()) {
      try {
        const { signupUser } = await import('../data/csvAuth.js');
        await signupUser({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          location: formData.location,
          password: formData.password,
          role,
          acres: role === 'farmer' ? formData.acres : undefined
        });

        alert('Registration successful! Please log in.');
        onNavigate('login');
      } catch (error) {
        setServerError(error.message || 'Registration failed');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-950/20 dark:via-teal-950/10 flex items-center justify-center p-4">
      <div className="max-w-md w-full glass-card border border-white/20 dark:border-slate-800/80 p-8 shadow-2xl transition-all duration-300">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 
            onClick={handleTitleClick}
            className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2 cursor-pointer select-none"
          >
            Join AgriVore
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">Connect farmers and buyers seamlessly</p>
          {serverError && (
            <p className="mt-3 text-red-500 text-xs font-semibold bg-red-500/10 border border-red-500/20 py-2 rounded-xl">
              {serverError}
            </p>
          )}
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
            Select Your Role <span className="text-red-500">*</span>
          </label>
          <div className={`grid gap-3 ${showAdmin ? 'grid-cols-3' : 'grid-cols-2'}`}>
            <button
              type="button"
              onClick={() => handleRoleChange('farmer')}
              className={`p-3.5 rounded-xl border transition-all duration-200 flex flex-col items-center gap-1.5 ${
                role === 'farmer'
                  ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-md text-emerald-600'
                  : 'border-slate-200 dark:border-slate-800 hover:border-emerald-300 hover:bg-emerald-50/20 text-slate-400 hover:text-emerald-500'
              }`}
            >
              <Sprout className="w-6 h-6" />
              <span className="text-xs font-bold">Farmer</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange('buyer')}
              className={`p-3.5 rounded-xl border transition-all duration-200 flex flex-col items-center gap-1.5 ${
                role === 'buyer'
                  ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-md text-emerald-600'
                  : 'border-slate-200 dark:border-slate-800 hover:border-emerald-300 hover:bg-emerald-50/20 text-slate-400 hover:text-emerald-500'
              }`}
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="text-xs font-bold">Buyer</span>
            </button>

            {showAdmin && (
              <button
                type="button"
                onClick={() => handleRoleChange('admin')}
                className={`p-3.5 rounded-xl border transition-all duration-200 flex flex-col items-center gap-1.5 ${
                  role === 'admin'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-md text-emerald-600'
                    : 'border-slate-200 dark:border-slate-800 hover:border-emerald-300 hover:bg-emerald-50/20 text-slate-400 hover:text-emerald-500'
                }`}
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="text-xs font-bold">Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* Form */}
        {role ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border rounded-xl focus:ring-2 focus:outline-none text-sm transition-all ${
                    errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                  }`}
                  placeholder="Your full name"
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border rounded-xl focus:ring-2 focus:outline-none text-sm transition-all ${
                    errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                  }`}
                  placeholder="your.email@example.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
            </div>

            {/* Phone & OTP Section */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={otpVerified}
                    className={`w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border rounded-xl focus:ring-2 focus:outline-none text-sm transition-all ${
                      errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                    } ${otpVerified ? 'bg-emerald-50/20 text-emerald-600 border-emerald-500/40' : ''}`}
                    placeholder="10-digit number"
                  />
                </div>
                {!otpVerified && (
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={timer > 0}
                    className="px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-600/50 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                  >
                    {timer > 0 ? `Resend (${timer}s)` : 'Send OTP'}
                  </button>
                )}
              </div>
              {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</p>}

              {otpSent && !otpVerified && (
                <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400">Enter 4-Digit OTP *</label>
                    <span className="text-[10px] text-emerald-600 font-semibold">(Default: 1234)</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength="4"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-center font-mono text-sm tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                      placeholder="••••"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyOtp}
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all"
                    >
                      Verify
                    </button>
                  </div>
                  {otpError && <p className="text-red-500 text-[10px] font-medium">{otpError}</p>}
                </div>
              )}

              {otpVerified && (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 p-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Phone Number Verified via OTP</span>
                </div>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                Location / City <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className={`w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border rounded-xl focus:ring-2 focus:outline-none text-sm transition-all ${
                    errors.location ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                  }`}
                  placeholder="e.g. Punjab, India"
                />
              </div>
              {errors.location && <p className="text-red-500 text-xs mt-1 font-medium">{errors.location}</p>}
            </div>

            {/* Land Area for Farmers */}
            {role === 'farmer' && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  Land Area (Acres) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Sprout className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="number"
                    name="acres"
                    value={formData.acres}
                    onChange={handleInputChange}
                    step="0.01"
                    className={`w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border rounded-xl focus:ring-2 focus:outline-none text-sm transition-all ${
                      errors.acres ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                    }`}
                    placeholder="Land size in acres"
                  />
                </div>
                {errors.acres && <p className="text-red-500 text-xs mt-1 font-medium">{errors.acres}</p>}
              </div>
            )}

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border rounded-xl focus:ring-2 focus:outline-none text-sm transition-all ${
                    errors.password ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                  }`}
                  placeholder="Min 6 characters"
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border rounded-xl focus:ring-2 focus:outline-none text-sm transition-all ${
                    errors.confirmPassword ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                  }`}
                  placeholder="Confirm your password"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 font-medium">{errors.confirmPassword}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 flex items-center justify-center"
            >
              Sign Up as {role === 'farmer' ? 'Farmer' : 'Buyer'}
            </button>
          </form>
        ) : (
          <div className="p-4 bg-slate-50 dark:bg-slate-900/30 border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">Please select your role above to continue</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-slate-600 dark:text-slate-400">
          Already have an account?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-bold"
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
