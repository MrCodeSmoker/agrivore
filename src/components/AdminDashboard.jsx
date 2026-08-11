import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, Users, Shield, LogOut, CheckCircle2, User, Activity, Plus, Edit2, Trash2, X, DollarSign } from 'lucide-react';
import { getMergedUsers } from '../data/csvAuth';
import { getListings, getBids } from '../data/csvDataLoader';

const AdminDashboard = ({ onNavigate, userData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [listings, setListings] = useState([]);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal and CRUD States
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'farmer', location: '', password: '123456' });

  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({ title: '', farmer: '', price: '', unit: 'kg', available: '', location: '' });

  const loadData = async () => {
    try {
      const u = await getMergedUsers();
      const l = await getListings();
      const b = await getBids();
      setUsers(u);
      setListings(l);
      setBids(b);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    onNavigate('landing');
    window.history.pushState({}, '', '/');
  };

  // --- USER CRUD ---
  const openAddUser = () => {
    setEditingUser(null);
    setUserForm({ name: '', email: '', role: 'farmer', location: '', password: '123456' });
    setShowUserModal(true);
  };

  const openEditUser = (user) => {
    setEditingUser(user);
    setUserForm({ name: user.name, email: user.email, role: user.role, location: user.location || '', password: user.password || '123456' });
    setShowUserModal(true);
  };

  const handleSaveUser = (e) => {
    e.preventDefault();
    if (!userForm.name || !userForm.email) return;

    if (editingUser) {
      // Update
      setUsers(prev => prev.map(u => u.email === editingUser.email ? { ...u, ...userForm } : u));
    } else {
      // Create
      setUsers(prev => [...prev, { ...userForm }]);
    }
    setShowUserModal(false);
  };

  const handleDeleteUser = (email) => {
    if (window.confirm('Are you sure you want to remove this user?')) {
      setUsers(prev => prev.filter(u => u.email !== email));
    }
  };

  // --- PRODUCT CRUD ---
  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({ title: '', farmer: '', price: '', unit: 'kg', available: '', location: '' });
    setShowProductModal(true);
  };

  const openEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductForm({ title: prod.title, farmer: prod.farmer, price: prod.price, unit: prod.unit, available: prod.available, location: prod.location });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productForm.title || !productForm.price) return;

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      available: Number(productForm.available)
    };

    if (editingProduct) {
      setListings(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...payload } : p));
    } else {
      setListings(prev => [...prev, { id: listings.length + 201, matchScore: 90, ...payload }]);
    }
    setShowProductModal(false);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to remove this listing?')) {
      setListings(prev => prev.filter(p => p.id !== id));
    }
  };

  // --- BID STATUS UPDATE (Advanced Escrow CRUD) ---
  const handleUpdateBidStatus = (bidId, status) => {
    setBids(prev => prev.map(b => b.id === bidId ? { ...b, status } : b));
  };

  const stats = {
    totalUsers: users.length,
    totalListings: listings.length,
    farmers: users.filter(u => u.role === 'farmer').length,
    buyers: users.filter(u => u.role === 'buyer').length,
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-[#0d1222]/80 border-b md:border-b-0 md:border-r border-slate-800 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Shield className="w-6 h-6 text-emerald-450 animate-pulse" />
            <span className="font-black text-white tracking-widest text-lg uppercase">AGRIVORE CORE</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4.5 h-4.5" /> },
              { id: 'users', label: 'User Directory', icon: <Users className="w-4.5 h-4.5" /> },
              { id: 'products', label: 'Product Catalog', icon: <Package className="w-4.5 h-4.5" /> },
              { id: 'bids', label: 'Bids & Escrows', icon: <DollarSign className="w-4.5 h-4.5" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 border border-emerald-500 text-white shadow-lg shadow-emerald-600/10'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 mt-8 px-4 py-3 bg-red-950/20 hover:bg-red-900/20 border border-red-900/35 hover:border-red-500/30 text-red-400 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      {/* Main Panel Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-slate-800/60">
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">System Terminal</h1>
            <p className="text-xs text-slate-500 mt-1">Authorized access: {userData?.email || 'admin@agrivore.in'}</p>
          </div>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded-full uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5" /> Node Active
          </span>
        </header>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-slate-800 border-t-emerald-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Overview Panel */}
            {activeTab === 'overview' && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Accounts', val: stats.totalUsers, desc: 'Registered user profiles' },
                    { label: 'Active Listings', val: stats.totalListings, desc: 'Live crop listings' },
                    { label: 'Farmer Accounts', val: stats.farmers, desc: 'Verified farm managers' },
                    { label: 'Buyer Accounts', val: stats.buyers, desc: 'Registered wholesale buyers' }
                  ].map((s, i) => (
                    <div key={i} className="glass-card p-6 border border-slate-800 bg-[#0d1222]/40">
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{s.label}</p>
                      <p className="text-3xl font-black text-white mt-2">{s.val}</p>
                      <p className="text-[10px] text-slate-500 mt-1">{s.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="glass-card p-6 border border-slate-800 bg-[#0d1222]/20">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Mandi Connection State</h3>
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs mb-3">
                    <span className="text-slate-400">Database Connection Mode</span>
                    <span className="font-extrabold text-emerald-450 uppercase tracking-widest">CSV Offline Bypass ✓</span>
                  </div>
                </div>
              </>
            )}

            {/* Users Directory CRUD */}
            {activeTab === 'users' && (
              <div className="glass-card border border-slate-800 bg-[#0d1222]/40 overflow-hidden">
                <div className="p-6 border-b border-slate-800/80 flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">User Directory</h3>
                  <button
                    onClick={openAddUser}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add User
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0b0f19] border-b border-slate-800 text-slate-450 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Role</th>
                        <th className="p-4">Location</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 text-slate-300">
                      {users.map((u, i) => (
                        <tr key={i} className="hover:bg-[#0d1222]/30 transition-colors">
                          <td className="p-4 font-bold text-white">{u.name}</td>
                          <td className="p-4 font-mono">{u.email}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                              u.role === 'farmer' 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                                : u.role === 'buyer'
                                ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25'
                                : 'bg-purple-500/10 text-purple-400 border-purple-500/25'
                            }`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="p-4">{u.location || 'N/A'}</td>
                          <td className="p-4 text-right space-x-2">
                            <button onClick={() => openEditUser(u)} className="text-slate-400 hover:text-white p-1">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteUser(u.email)} className="text-red-400 hover:text-red-500 p-1">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Product Directory CRUD */}
            {activeTab === 'products' && (
              <div className="glass-card border border-slate-800 bg-[#0d1222]/40 overflow-hidden">
                <div className="p-6 border-b border-slate-800/80 flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Supply Catalog</h3>
                  <button
                    onClick={openAddProduct}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Listing
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0b0f19] border-b border-slate-800 text-slate-450 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-4">Listing Name</th>
                        <th className="p-4">Farmer</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Available</th>
                        <th className="p-4">Location</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 text-slate-300">
                      {listings.map((p, i) => (
                        <tr key={i} className="hover:bg-[#0d1222]/30 transition-colors">
                          <td className="p-4 font-bold text-white">{p.title}</td>
                          <td className="p-4 text-slate-400">{p.farmer}</td>
                          <td className="p-4 text-emerald-400 font-bold">₹{p.price}/{p.unit}</td>
                          <td className="p-4">{p.available} {p.unit}</td>
                          <td className="p-4">{p.location}</td>
                          <td className="p-4 text-right space-x-2">
                            <button onClick={() => openEditProduct(p)} className="text-slate-400 hover:text-white p-1">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteProduct(p.id)} className="text-red-400 hover:text-red-500 p-1">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Bids & Escrows CRUD (Advanced Sourcing Module) */}
            {activeTab === 'bids' && (
              <div className="glass-card border border-slate-800 bg-[#0d1222]/40 overflow-hidden">
                <div className="p-6 border-b border-slate-800/80">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Buyer Bids & Escrow Settlement</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0b0f19] border-b border-slate-800 text-slate-450 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-4">Bid ID</th>
                        <th className="p-4">Buyer</th>
                        <th className="p-4">Offer Price</th>
                        <th className="p-4">Quantity Sourced</th>
                        <th className="p-4">Escrow Status</th>
                        <th className="p-4 text-right">Moderator Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 text-slate-300">
                      {bids.map((b, i) => (
                        <tr key={i} className="hover:bg-[#0d1222]/30 transition-colors">
                          <td className="p-4 font-mono font-bold text-white">#00{b.id}</td>
                          <td className="p-4">{b.buyerName}</td>
                          <td className="p-4 text-emerald-400 font-bold">₹{b.bidPrice}/kg</td>
                          <td className="p-4">{b.quantity} kg</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                              b.status === 'Accepted'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                                : b.status === 'Pending'
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/25'
                                : 'bg-red-500/10 text-red-400 border-red-500/25'
                            }`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => handleUpdateBidStatus(b.id, 'Accepted')}
                              className="px-2 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-lg text-[10px] font-bold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleUpdateBidStatus(b.id, 'Rejected')}
                              className="px-2 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-450 border border-red-500/20 rounded-lg text-[10px] font-bold"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* --- USER CRUD MODAL --- */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm glass-card p-6 border border-white/10 bg-[#0d1222] shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button onClick={() => setShowUserModal(false)} className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-800/80">
              {editingUser ? 'Edit User Profile' : 'Add New Account'}
            </h3>
            <form onSubmit={handleSaveUser} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={userForm.name}
                  onChange={(e) => setUserForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={userForm.email}
                  disabled={!!editingUser}
                  onChange={(e) => setUserForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white disabled:opacity-50"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Role Type</label>
                <select
                  value={userForm.role}
                  onChange={(e) => setUserForm(prev => ({ ...prev, role: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                >
                  <option value="farmer">Farmer</option>
                  <option value="buyer">Buyer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Location</label>
                <input
                  type="text"
                  value={userForm.location}
                  onChange={(e) => setUserForm(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                />
              </div>
              <button type="submit" className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl text-xs uppercase tracking-wider transition-all">
                Save Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- PRODUCT CRUD MODAL --- */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm glass-card p-6 border border-white/10 bg-[#0d1222] shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button onClick={() => setShowProductModal(false)} className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-800/80">
              {editingProduct ? 'Edit Crop Details' : 'Create Market Listing'}
            </h3>
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Harvest Name</label>
                <input
                  type="text"
                  value={productForm.title}
                  onChange={(e) => setProductForm(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Farmer Name</label>
                <input
                  type="text"
                  value={productForm.farmer}
                  onChange={(e) => setProductForm(prev => ({ ...prev, farmer: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.price}
                    onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Unit</label>
                  <select
                    value={productForm.unit}
                    onChange={(e) => setProductForm(prev => ({ ...prev, unit: e.target.value }))}
                    className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                  >
                    <option value="kg">kg</option>
                    <option value="quintal">quintal</option>
                    <option value="ton">ton</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Available Quantity</label>
                <input
                  type="number"
                  value={productForm.available}
                  onChange={(e) => setProductForm(prev => ({ ...prev, available: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Location</label>
                <input
                  type="text"
                  value={productForm.location}
                  onChange={(e) => setProductForm(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 text-white"
                />
              </div>
              <button type="submit" className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl text-xs uppercase tracking-wider transition-all">
                Save Listing
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
