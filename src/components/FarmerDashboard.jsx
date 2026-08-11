import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Sprout, LogOut, Package, TrendingUp, Users, Activity, PlusCircle, CheckCircle, XCircle } from 'lucide-react';
import { getListings, getBids } from '../data/csvDataLoader';

const FarmerDashboard = ({ onNavigate, userData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [listings, setListings] = useState([]);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  // New crop form state
  const [newCrop, setNewCrop] = useState({
    title: '',
    category: 'Vegetables',
    price: '',
    unit: 'kg',
    available: '',
    location: userData?.location || 'Tamil Nadu'
  });

  const loadData = async () => {
    try {
      const l = await getListings();
      const b = await getBids();
      // Filter listings for this farmer
      const farmerListings = l.filter(item => item.farmer === userData?.name || item.farmer === 'Kumar Farms');
      setListings(farmerListings);
      setBids(b);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [userData]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    onNavigate('landing');
    window.history.pushState({}, '', '/');
  };

  const handleCreateListing = (e) => {
    e.preventDefault();
    if (!newCrop.title || !newCrop.price || !newCrop.available) {
      alert('Please fill out all fields');
      return;
    }

    const payload = {
      id: listings.length + 101,
      title: newCrop.title,
      farmer: userData?.name || 'John Farmer',
      category: newCrop.category,
      price: Number(newCrop.price),
      unit: newCrop.unit,
      available: Number(newCrop.available),
      location: newCrop.location,
      matchScore: 95
    };

    setListings(prev => [payload, ...prev]);
    alert('Listing created successfully!');
    setNewCrop({
      title: '',
      category: 'Vegetables',
      price: '',
      unit: 'kg',
      available: '',
      location: userData?.location || 'Tamil Nadu'
    });
    setActiveTab('listings');
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-[#0d1222]/80 border-b md:border-b-0 md:border-r border-slate-800 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Sprout className="w-6 h-6 text-emerald-450 animate-pulse" />
            <span className="font-black text-white tracking-widest text-lg uppercase">AGRIVORE FARMER</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'overview', label: 'Dashboard', icon: <Activity className="w-4.5 h-4.5" /> },
              { id: 'add-product', label: 'List Crop', icon: <PlusCircle className="w-4.5 h-4.5" /> },
              { id: 'listings', label: 'My Listings', icon: <Package className="w-4.5 h-4.5" /> },
              { id: 'bids', label: 'Incoming Bids', icon: <TrendingUp className="w-4.5 h-4.5" /> }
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

      {/* Main Content Area */}
      <div className="flex-1 p-8 overflow-y-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-slate-800/60">
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">Welcome Back, {userData?.name || 'Farmer'}</h1>
            <p className="text-xs text-slate-500 mt-1">Acres of Cultivation: {userData?.acres || '12.5'} Acres • {userData?.location || 'Coimbatore'}</p>
          </div>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded-full uppercase tracking-wider">
            <Sprout className="w-3.5 h-3.5" /> Farmer Node Verified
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
                    { label: 'Total Land', val: `${userData?.acres || '12.5'} Acres`, desc: 'Acres of Cultivation' },
                    { label: 'My Crop Listings', val: listings.length, desc: 'Active marketplace listings' },
                    { label: 'Incoming Buyer Bids', val: bids.length, desc: 'Pending/Accepted negotiation bids' },
                    { label: 'Connection Mode', val: 'CSV Offline', desc: 'Mock database local bypass' }
                  ].map((s, i) => (
                    <div key={i} className="glass-card p-6 border border-slate-800 bg-[#0d1222]/40">
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{s.label}</p>
                      <p className="text-3xl font-black text-white mt-2">{s.val}</p>
                      <p className="text-[10px] text-slate-500 mt-1">{s.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="glass-card p-6 border border-slate-800 bg-[#0d1222]/20">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Live Market Signals</h3>
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs mb-3">
                    <span className="text-slate-400">Tomato Mandi price range</span>
                    <span className="font-extrabold text-emerald-450 uppercase tracking-widest">₹28 - ₹34/kg ✓</span>
                  </div>
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-slate-400">Green Chilli market signal</span>
                    <span className="font-extrabold text-emerald-450 uppercase tracking-widest">High Demand ✓</span>
                  </div>
                </div>
              </>
            )}

            {/* List Crop Form */}
            {activeTab === 'add-product' && (
              <div className="glass-card p-8 border border-slate-800 bg-[#0d1222]/40 max-w-xl">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-800/80">List New Harvest Supply</h3>
                
                <form onSubmit={handleCreateListing} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Harvest Name</label>
                    <input
                      type="text"
                      value={newCrop.title}
                      onChange={(e) => setNewCrop(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                      placeholder="e.g. Fresh Organic Tomatoes"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Price (₹)</label>
                      <input
                        type="number"
                        value={newCrop.price}
                        onChange={(e) => setNewCrop(prev => ({ ...prev, price: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                        placeholder="e.g. 30"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Unit</label>
                      <select
                        value={newCrop.unit}
                        onChange={(e) => setNewCrop(prev => ({ ...prev, unit: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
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
                      value={newCrop.available}
                      onChange={(e) => setNewCrop(prev => ({ ...prev, available: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                      placeholder="e.g. 500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all duration-200"
                  >
                    Publish Listing
                  </button>
                </form>
              </div>
            )}

            {/* My Listings */}
            {activeTab === 'listings' && (
              <div className="glass-card border border-slate-800 bg-[#0d1222]/40 overflow-hidden">
                <div className="p-6 border-b border-slate-800/80">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">My Active Harvests</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0b0f19] border-b border-slate-800 text-slate-450 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-4">Harvest</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Quantity Available</th>
                        <th className="p-4">Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 text-slate-300">
                      {listings.map((p, i) => (
                        <tr key={i} className="hover:bg-[#0d1222]/30 transition-colors">
                          <td className="p-4 font-bold text-white">{p.title}</td>
                          <td className="p-4 text-emerald-400 font-bold">₹{p.price}/{p.unit}</td>
                          <td className="p-4">{p.available} {p.unit}</td>
                          <td className="p-4">{p.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Incoming Bids */}
            {activeTab === 'bids' && (
              <div className="glass-card border border-slate-800 bg-[#0d1222]/40 overflow-hidden">
                <div className="p-6 border-b border-slate-800/80">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Incoming Buyer Offers</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0b0f19] border-b border-slate-800 text-slate-450 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-4">Bid ID</th>
                        <th className="p-4">Buyer</th>
                        <th className="p-4">Offer Price</th>
                        <th className="p-4">Quantity Sourced</th>
                        <th className="p-4">Negotiation Status</th>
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
    </div>
  );
};

export default FarmerDashboard;
