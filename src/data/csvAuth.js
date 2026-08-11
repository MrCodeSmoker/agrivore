// Client-side CSV Authentication Bypass for Hackathon Demo

// Parse CSV text helper
const parseCSV = (csvText) => {
  const lines = csvText.split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  const users = [];

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const values = lines[i].split(',').map(v => v.trim());
    const user = {};
    headers.forEach((header, index) => {
      user[header] = values[index];
    });
    users.push(user);
  }
  return users;
};

// Retrieve all users (CSV + localStorage registered users)
export const getMergedUsers = async () => {
  let csvUsers = [];
  try {
    const response = await fetch('/credentials.csv');
    if (response.ok) {
      const text = await response.text();
      csvUsers = parseCSV(text);
    }
  } catch (err) {
    console.error('Failed to load credentials.csv, falling back to local storage', err);
  }

  const localUsersStr = localStorage.getItem('registeredUsers');
  const localUsers = localUsersStr ? JSON.parse(localUsersStr) : [];

  return [...csvUsers, ...localUsers];
};

// Handle Login
export const loginUser = async (email, password, role) => {
  const users = await getMergedUsers();
  const match = users.find(u => u.email === email && u.role === role);

  if (!match) {
    throw new Error('Invalid credentials or incorrect role mapping');
  }

  if (match.password !== password) {
    throw new Error('Invalid password credentials');
  }

  return {
    name: match.name,
    email: match.email,
    phone: match.phone,
    location: match.location,
    role: match.role,
    acres: match.acres
  };
};

// Handle Signup
export const signupUser = async (userPayload) => {
  const users = await getMergedUsers();
  const exists = users.some(u => u.email === userPayload.email);

  if (exists) {
    throw new Error('An account with this email already exists');
  }

  const localUsersStr = localStorage.getItem('registeredUsers');
  const localUsers = localUsersStr ? JSON.parse(localUsersStr) : [];
  
  localUsers.push(userPayload);
  localStorage.setItem('registeredUsers', JSON.stringify(localUsers));
  return true;
};
