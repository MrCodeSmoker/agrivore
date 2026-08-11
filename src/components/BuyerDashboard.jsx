import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Store, LogOut, Package, TrendingUp, ShoppingBag, Activity, PlusCircle, CheckCircle, Search, Sparkles } from 'lucide-react';
import { getListings, getBids } from '../data/csvDataLoader';

const BuyerDashboard = ({ onNavigate, userData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [listings, setListings] = useState([]);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Bid Form State
  const [activeBidItem, setActiveBidItem] = useState(null);
  const [bidForm, setBidForm] = useState({ price: '', quantity: '' });

  const loadData = async () => {
    try {
      const l = await getListings();
      const b = await getBids();
      setListings(l);
      // Filter bids placed by this buyer
      const buyerBids = b.filter(item => item.buyerName === userData?.name || item.buyerName === 'AgriCorp Retail');
      setBids(buyerBids);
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

  const handlePlaceBid = (e) => {
    e.preventDefault();
    if (!bidForm.price || !bidForm.quantity) {
      alert('Please fill out all fields');
      return;
    }

    const payload = {
      id: bids.length + 101,
      listingId: activeBidItem.id,
      buyerName: userData?.name || 'AgriCorp Retail',
      bidPrice: Number(bidForm.price),
      quantity: Number(bidForm.quantity),
      status: 'Pending'
    };

    setBids(prev => [payload, ...prev]);
    alert('Bid placed successfully!');
    setActiveBidItem(null);
    setBidForm({ price: '', quantity: '' });
    setActiveTab('bids');
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-[#0d1222]/80 border-b md:border-b-0 md:border-r border-slate-800 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Store className="w-6 h-6 text-emerald-450 animate-pulse" />
            <span className="font-black text-white tracking-widest text-lg uppercase">AGRIVORE BUYER</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'overview', label: 'Dashboard', icon: <Activity className="w-4.5 h-4.5" /> },
              { id: 'catalog', label: 'Supply Catalog', icon: <Search className="w-4.5 h-4.5" /> },
              { id: 'bids', label: 'My Active Bids', icon: <TrendingUp className="w-4.5 h-4.5" /> }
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
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">Welcome Back, {userData?.name || 'Buyer'}</h1>
            <p className="text-xs text-slate-500 mt-1">Enterprise Sourcing Node • {userData?.location || 'Chennai, India'}</p>
          </div>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded-full uppercase tracking-wider">
            <Store className="w-3.5 h-3.5" /> Buyer Node Active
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
                    { label: 'Sourcing Orders', val: bids.length, desc: 'Negotiation orders placed' },
                    { label: 'Marketplace Listings', val: listings.length, desc: 'Verified farm listings' },
                    { label: 'Connection Status', val: 'Active', desc: 'Secure local CSV bypass' },
                    { label: 'Region Filter', val: userData?.location || 'Chennai', desc: 'Sourcing area' }
                  ].map((s, i) => (
                    <div key={i} className="glass-card p-6 border border-slate-800 bg-[#0d1222]/40">
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{s.label}</p>
                      <p className="text-3xl font-black text-white mt-2">{s.val}</p>
                      <p className="text-[10px] text-slate-500 mt-1">{s.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="glass-card p-6 border border-slate-800 bg-[#0d1222]/20">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Sourcing Analytics</h3>
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs mb-3">
                    <span className="text-slate-400">Average tomato price rate</span>
                    <span className="font-extrabold text-emerald-450 uppercase tracking-widest">₹30/kg ✓</span>
                  </div>
                  <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-slate-400">Total matched suppliers near Coimbatore</span>
                    <span className="font-extrabold text-emerald-450 uppercase tracking-widest">820 Farms ✓</span>
                  </div>
                </div>
              </>
            )}

            {/* Sourcing Supply Catalog */}
            {activeTab === 'catalog' && (
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Verified Supplier Inventory</h3>

                {activeBidItem ? (
                  <div className="glass-card p-8 border border-slate-800 bg-[#0d1222]/40 max-w-xl">
                    <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">Place Offer on: {activeBidItem.title}</h4>
                    <p className="text-xs text-slate-500 mb-6">Listed price: ₹{activeBidItem.price}/{activeBidItem.unit} • Listed by: {activeBidItem.farmer}</p>
                    
                    <form onSubmit={handlePlaceBid} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Your Offer Price (₹/{activeBidItem.unit})</label>
                        <input
                          type="number"
                          value={bidForm.price}
                          onChange={(e) => setBidForm(prev => ({ ...prev, price: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                          placeholder={`Listed at ${activeBidItem.price}`}
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Quantity to Solder ({activeBidItem.unit})</label>
                        <input
                          type="number"
                          value={bidForm.quantity}
                          onChange={(e) => setBidForm(prev => ({ ...prev, quantity: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 text-white"
                          placeholder={`Max available: ${activeBidItem.available}`}
                        />
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="submit"
                          className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3 rounded-xl transition-all"
                        >
                          Submit Bid
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveBidItem(null)}
                          className="px-6 py-3 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl hover:text-white transition-all text-sm font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listings.map((p, i) => (
                      <div key={i} className="glass-card p-5 border border-slate-800 bg-[#0d1222]/40 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <h4 className="text-sm font-bold text-white">{p.title}</h4>
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                              {p.matchScore}% Match
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500">Supplier: {p.farmer}</p>
                          <p className="text-lg font-black text-emerald-450 mt-3">₹{p.price}/{p.unit}</p>
                          <p className="text-[11px] text-slate-400 mt-1">Available: {p.available} {p.unit}</p>
                        </div>

                        <button
                          onClick={() => setActiveBidItem(p)}
                          className="w-full mt-4 bg-slate-900 hover:bg-slate-950 border border-slate-800 hover:border-emerald-500/25 text-white font-bold py-2 rounded-xl text-xs uppercase tracking-wider transition-all"
                        >
                          Bid on Harvest
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* My Active Bids */}
            {activeTab === 'bids' && (
              <div className="glass-card border border-slate-800 bg-[#0d1222]/40 overflow-hidden">
                <div className="p-6 border-b border-slate-800/80">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">My Sourcing Bids</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0b0f19] border-b border-slate-800 text-slate-450 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-4">Bid ID</th>
                        <th className="p-4">Crop Listing ID</th>
                        <th className="p-4">My Bid Price</th>
                        <th className="p-4">Quantity Sourced</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 text-slate-300">
                      {bids.map((b, i) => (
                        <tr key={i} className="hover:bg-[#0d1222]/30 transition-colors">
                          <td className="p-4 font-mono font-bold text-white">#00{b.id}</td>
                          <td className="p-4 text-slate-400">Listing #{b.listingId}</td>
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

export default BuyerDashboard;
