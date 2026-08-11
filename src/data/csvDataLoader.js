// CSV Data Loader for AgriVore Dashboards

const parseCSV = (csvText) => {
  const lines = csvText.split('\n');
  if (lines.length === 0 || !lines[0].trim()) return [];
  const headers = lines[0].split(',').map(h => h.trim());
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const values = lines[i].split(',').map(v => v.trim());
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    rows.push(row);
  }
  return rows;
};

export const getListings = async () => {
  try {
    const response = await fetch('/data/listings.csv');
    if (!response.ok) throw new Error('Failed to load listings');
    const text = await response.text();
    return parseCSV(text).map(item => ({
      ...item,
      id: Number(item.id),
      price: Number(item.price),
      available: Number(item.available),
      matchScore: Number(item.matchScore)
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const getBids = async () => {
  try {
    const response = await fetch('/data/bids.csv');
    if (!response.ok) throw new Error('Failed to load bids');
    const text = await response.text();
    return parseCSV(text).map(item => ({
      ...item,
      id: Number(item.id),
      listingId: Number(item.listingId),
      bidPrice: Number(item.bidPrice),
      quantity: Number(item.quantity)
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const getAnalytics = async () => {
  try {
    const response = await fetch('/data/analytics.csv');
    if (!response.ok) throw new Error('Failed to load analytics');
    const text = await response.text();
    return parseCSV(text).map(item => ({
      ...item,
      price: Number(item.price)
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
};
