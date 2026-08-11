export const marketSignals = [
  { id: '1', name: 'Tomato', status: 'HIGH DEMAND', change: 12, trend: 'up' },
  { id: '2', name: 'Potato', status: 'STABLE', change: 4, trend: 'neutral' },
  { id: '3', name: 'Onion', status: 'RISING', change: 8, trend: 'up' }
];

export const platformStats = {
  activeListings: 1240,
  avgMarketPrice: 28.5, // per kg
  demandIndex: 88, // out of 100
  nearbyFarms: 34
};

export const sampleProducts = [
  {
    id: 'prod1',
    title: 'Fresh Grade-A Tomatoes',
    farmer: 'Kumar Farms',
    verified: true,
    price: 30,
    unit: 'kg',
    available: 500,
    location: 'Pollachi',
    matchScore: 94,
    category: 'Vegetables'
  },
  {
    id: 'prod2',
    title: 'Fresh Potatoes',
    farmer: 'Arun Farms',
    verified: true,
    price: 24,
    unit: 'kg',
    available: 800,
    location: 'Coimbatore',
    matchScore: 89,
    category: 'Vegetables'
  },
  {
    id: 'prod3',
    title: 'Organic Bananas',
    farmer: 'Ravi Farms',
    verified: true,
    price: 42,
    unit: 'kg',
    available: 300,
    location: 'Erode',
    matchScore: 84,
    category: 'Fruits'
  },
  {
    id: 'prod4',
    title: 'Premium Basmati Rice',
    farmer: 'Srinivasan Farms',
    verified: true,
    price: 68,
    unit: 'kg',
    available: 1200,
    location: 'Salem',
    matchScore: 91,
    category: 'Grains'
  },
  {
    id: 'prod5',
    title: 'Organic Black Pepper',
    farmer: 'Western Ghats Organic',
    verified: true,
    price: 350,
    unit: 'kg',
    available: 150,
    location: 'Valparai',
    matchScore: 95,
    category: 'Spices'
  }
];

export const sampleMatches = [
  {
    id: 'match1',
    farmer: 'Kumar Farms',
    score: 94,
    price: 30,
    distance: 14,
    available: 500,
    grade: 'Grade A',
    reasons: [
      'Price within budget',
      'Quantity available',
      'Location match',
      'Quality match'
    ]
  },
  {
    id: 'match2',
    farmer: 'Arun Farms',
    score: 89,
    price: 28,
    distance: 18,
    available: 800,
    grade: 'Grade A',
    reasons: [
      'Quantity available',
      'Location match',
      'Quality match'
    ]
  },
  {
    id: 'match3',
    farmer: 'Ravi Farms',
    score: 84,
    price: 32,
    distance: 22,
    available: 400,
    grade: 'Grade B+',
    reasons: [
      'Quantity available',
      'Location match'
    ]
  }
];

export const cropTrends = {
  tomato: {
    average: 28,
    demand: 'HIGH',
    trend: '+8.4%',
    range: '₹28–31/kg',
    history: [
      { date: 'Mon', price: 26, demand: 70 },
      { date: 'Tue', price: 27, demand: 75 },
      { date: 'Wed', price: 28, demand: 82 },
      { date: 'Thu', price: 29, demand: 88 },
      { date: 'Fri', price: 28, demand: 85 },
      { date: 'Sat', price: 30, demand: 90 },
      { date: 'Sun', price: 31, demand: 94 }
    ]
  }
};
