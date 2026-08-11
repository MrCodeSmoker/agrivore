import React, { useState } from 'react';
import { Sprout, ShoppingCart, Shield, Mail, Lock } from 'lucide-react';

const Login = ({ onNavigate }) => {
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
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
    setFormData({ email: '', password: '' });
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const [serverError, setServerError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (validateForm()) {
      try {
        const { loginUser } = await import('../data/csvAuth.js');
        const userData = await loginUser(formData.email, formData.password, role);

        const currentUser = {
          role: role,
          userData
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        if (role === 'farmer') {
          onNavigate('farmer-dashboard');
        } else if (role === 'buyer') {
          onNavigate('buyer-dashboard');
        } else if (role === 'admin') {
          onNavigate('admin-dashboard');
        }
      } catch (error) {
        setServerError(error.message || 'Login failed');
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
            Welcome Back
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">Log in to your AgriVore account</p>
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
                <Shield className="w-6 h-6" />
                <span className="text-xs font-bold">Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* Form */}
        {role ? (
          <form onSubmit={handleSubmit} className="space-y-4">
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
                    errors.email 
                      ? 'border-red-500 focus:ring-red-200 dark:focus:ring-red-900/30' 
                      : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                  }`}
                  placeholder="your.email@example.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
            </div>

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
                    errors.password 
                      ? 'border-red-500 focus:ring-red-200 dark:focus:ring-red-900/30' 
                      : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20 focus:border-emerald-500'
                  }`}
                  placeholder="Enter your password"
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-semibold"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 flex items-center justify-center"
            >
              Log In as {role === 'farmer' ? 'Farmer' : role === 'buyer' ? 'Buyer' : 'Admin'}
            </button>
          </form>
        ) : (
          <div className="p-4 bg-slate-50 dark:bg-slate-900/30 border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">Please select your role above to continue</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-slate-600 dark:text-slate-400">
          Don't have an account?{' '}
          <button
            onClick={() => onNavigate('signup')}
            className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-bold"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
