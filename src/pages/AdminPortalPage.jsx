import React, { useState, useEffect } from 'react';
import { Shield, Lock, Mail, User, Phone, MapPin, ArrowRight, LogOut, CheckCircle } from 'lucide-react';

const AdminPortalPage = ({ onNavigate, mode = 'login' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    confirmPassword: '',
    passcode: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (mode === 'logout') {
      localStorage.removeItem('currentUser');
      const timer = setTimeout(() => {
        onNavigate('landing');
        window.history.pushState({}, '', '/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [mode, onNavigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const [serverError, setServerError] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.passcode !== '9900') newErrors.passcode = 'Invalid Admin Passcode';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const { loginUser } = await import('../data/csvAuth.js');
      const userData = await loginUser(formData.email, formData.password, 'admin');

      setSuccess(true);
      const currentUser = {
        role: 'admin',
        userData
      };
      localStorage.setItem('currentUser', JSON.stringify(currentUser));

      setTimeout(() => {
        onNavigate('admin-dashboard');
        window.history.pushState({}, '', '/admin/dashboard');
      }, 1500);
    } catch (error) {
      setServerError(error.message || 'Authentication failed');
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Full name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const { signupUser } = await import('../data/csvAuth.js');
      await signupUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        password: formData.password,
        role: 'admin'
      });

      setSuccess(true);
      setTimeout(() => {
        onNavigate('admin-login');
        window.history.pushState({}, '', '/admin/login');
      }, 1500);
    } catch (error) {
      setServerError(error.message || 'Registration failed');
    }
  };

  if (mode === 'logout') {
    return (
      <div className="min-h-screen bg-[#070b13] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full glass-card border border-slate-800 p-8 text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-red-500/10 border border-red-500/25 rounded-full flex items-center justify-center text-red-500">
            <LogOut className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white uppercase tracking-wider">Admin Logged Out</h2>
          <p className="text-xs text-slate-500">Clearing administrative session and redirecting you to landing page...</p>
        </div>
      </div>
    );
  }

  const isLogin = mode === 'login';

  return (
    <div className="min-h-screen bg-[#070b13] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>

      <div className="max-w-md w-full glass-card border border-slate-800 p-8 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 bg-emerald-500/10 border border-emerald-500/25 rounded-full flex items-center justify-center text-emerald-450 mb-3 animate-pulse">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-widest uppercase">
            {isLogin ? 'AGRIVORE ADMIN' : 'ADMIN REGISTRATION'}
          </h1>
          <p className="text-[10px] text-emerald-450 font-bold uppercase tracking-widest mt-1">
            {isLogin ? 'Administrative Sourcing Terminal' : 'Create Admin Credentials'}
          </p>
          {serverError && (
            <p className="mt-3 text-red-500 text-xs font-semibold bg-red-500/10 border border-red-500/20 py-2 rounded-xl">
              {serverError}
            </p>
          )}
        </div>

        {success ? (
          <div className="text-center p-6 space-y-3 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl">
            <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-sm font-bold text-white uppercase">
              {isLogin ? 'Authentication Successful' : 'Registration Completed'}
            </h3>
            <p className="text-xs text-slate-500">
              {isLogin ? 'Initializing administrative workspace...' : 'Redirecting to sign-in terminal...'}
            </p>
          </div>
        ) : (
          <form onSubmit={isLogin ? handleLoginSubmit : handleSignupSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                      placeholder="Your name"
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                      placeholder="10-digit number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                      placeholder="e.g. Delhi, India"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                  placeholder="admin@agrivore.in"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.password}</p>}
            </div>

            {!isLogin && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                    placeholder="••••••••"
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.confirmPassword}</p>}
              </div>
            )}

            {isLogin && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Admin Security Passcode
                </label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
                  <input
                    type="password"
                    name="passcode"
                    value={formData.passcode}
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                    placeholder="Passcode (9900)"
                  />
                </div>
                {errors.passcode && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.passcode}</p>}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              {isLogin ? 'Sign In to Terminal' : 'Register Admin Account'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-xs text-slate-500">
          {isLogin ? (
            <>
              Need admin credentials?{' '}
              <button 
                onClick={() => {
                  window.history.pushState({}, '', '/admin/signup');
                  onNavigate('admin-signup');
                }} 
                className="text-emerald-450 hover:underline font-bold"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an admin account?{' '}
              <button 
                onClick={() => {
                  window.history.pushState({}, '', '/admin/login');
                  onNavigate('admin-login');
                }} 
                className="text-emerald-450 hover:underline font-bold"
              >
                Log In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPortalPage;
