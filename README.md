# AgriVore 🌾
> **"From Farm to Market. Powered by Intelligence."**

AgriVore is a premium, AI-powered agricultural marketplace designed to connect farmers directly with commercial buyers (retailers, wholesalers, restaurants, and consumers). By eliminating middlemen, AgriVore provides fair price discovery, smart matchmaking, and transaction transparency.

---

## 🚀 Key Modules & Visuals

### 1. Immersive Smart Landing Page
- **Professional SVG Pre-loader**: A minimal, rotating emerald progress indicator with clean logo branding.
- **Hero Dashboard**: A mock "Control Room" visualizing live Weather Alerts, Mandi Rates, Buyer Connect, and Demand Indices.
- **AI Match Engine**: Input sourcing criteria (e.g., *"Grade-A Tomatoes within 30km under ₹32/kg"*) to calculate instant match scores.
- **Market Intelligence Graphs**: Visual weekly Mandi Price Index representations for key crops.
- **Tamil Nadu Geo-discovery Mapping**: Simulated active farming nodes in Pollachi, Coimbatore, Erode, Salem, and Tiruppur.

### 2. MongoDB Database Integration
All user authentication records, crop inventory listings, and negotiation bids are processed and stored dynamically inside a secure MongoDB Atlas Cluster using Mongoose schemas:
- **`User Model`**: Maps Farmer, Buyer, and Admin credentials alongside profile locations and contact details.
- **`Listings Model`**: Hosts live agricultural supply catalogs with quantity limits and unit parameters.
- **`Bids Model`**: Tracks buyer negotiations and transaction values.

### 3. Redesigned Premium Dashboards
- **Farmer Dashboard**: List harvests, monitor land metrics, and approve incoming buyer bids.
- **Buyer Dashboard**: Search verified supply inventory, view AI match ratings, and submit custom bids.
- **Admin Terminal**: Manage user directories, active catalogs, and settle escrow payments.

---

## 🔑 Administrative Access

### 1. Direct URL Navigation
- **Admin Login**: [http://localhost:5176/admin/login](http://localhost:5176/admin/login)
- **Admin Sign Up**: [http://localhost:5176/admin/signup](http://localhost:5176/admin/signup)
- **Admin Log Out**: [http://localhost:5176/admin/logout](http://localhost:5176/admin/logout)

### 2. Secret Footer Shortcut
- Scroll to the bottom of the home landing page.
- Under **Platform**, click **Admin Terminal** to directly open the login workspace.

### 3. Login Credentials
- **Username**: `admin@agrivore.in`
- **Password**: `123456`
- **Security Passcode**: `9900`

---

## 🛠️ Installation & Execution

### 1. Project Setup
Install full-stack dependencies:
```bash
npm install
```

### 2. Configure Database Environment
Create a `.env` file at the root of the project:
```env
MONGODB_URI=mongodb+srv://agrivore_db:12345678@agrivore.sftfmau.mongodb.net/?appName=agrivore
```

### 3. Start Full-stack Services
Start the Express API server (backend):
```bash
npm run server
```

Start the Vite development application (frontend):
```bash
npm run dev
```
Access the application on: **[http://localhost:5176/](http://localhost:5176/)**
