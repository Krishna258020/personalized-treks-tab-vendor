# Trek Vendor Panel - Full Stack Application

## 📋 Project Overview
A complete vendor management system for personalized trek bookings with **React frontend** and **Node.js + MySQL backend**.

---

## 🏗️ Architecture

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (inline styles)
- **Location**: `/app/` (root directory)
- **Status**: ✅ Fully functional with mock data

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: MySQL (MariaDB 10.11)
- **Location**: `/app/backend/`
- **Port**: 8002
- **Status**: ✅ Fully implemented, NOT connected to frontend

---

## 📁 Project Structure

```
/app/
├── App.tsx                      # Main React component (with mock data)
├── types.ts                     # TypeScript interfaces
├── components/
│   ├── TrekTable.tsx           # Trek submissions table
│   ├── DealModal.tsx           # Deal creation modal
│   ├── AnalyticsDashboard.tsx  # Analytics cards
│   ├── FilterControls.tsx      # Search and filters
│   └── CompletedDealsView.tsx  # Completed deals view
├── package.json                # Frontend dependencies
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript config
│
└── backend/
    ├── server.js               # Express server
    ├── package.json            # Backend dependencies
    ├── .env                    # Environment variables
    ├── config/
    │   └── database.js         # MySQL connection pool
    ├── controllers/
    │   ├── vendorController.js
    │   ├── submissionController.js
    │   └── dealController.js
    ├── routes/
    │   ├── vendorRoutes.js
    │   ├── submissionRoutes.js
    │   └── dealRoutes.js
    └── scripts/
        ├── init-db.js          # Database initialization
        └── seed.js             # Data seeding
```

---

## 🗄️ Database Schema

### 1. vendors
| Column | Type | Description |
|--------|------|-------------|
| id | VARCHAR(50) PK | Vendor ID (v1, v2, etc.) |
| name | VARCHAR(255) | Vendor name |
| region | JSON | Array of service regions |
| created_at | TIMESTAMP | Creation timestamp |

### 2. trek_submissions
| Column | Type | Description |
|--------|------|-------------|
| id | INT AUTO_INCREMENT PK | Submission ID |
| submitted_at | VARCHAR(100) | Submission timestamp |
| user_id | VARCHAR(50) | Customer ID |
| user_name | VARCHAR(255) | Customer name |
| user_age | INT | Customer age |
| user_gender | ENUM | Male/Female/Other |
| contact_phone | VARCHAR(20) | Phone number |
| contact_email | VARCHAR(255) | Email address |
| trek_from | VARCHAR(255) | Starting location |
| trek_to | VARCHAR(255) | Destination |
| trek_state | VARCHAR(255) | State |
| preferred_date | DATE | Preferred trek date |
| created_at | TIMESTAMP | Record creation time |

### 3. completed_deals
| Column | Type | Description |
|--------|------|-------------|
| id | INT AUTO_INCREMENT PK | Deal ID |
| submission_id | INT | Reference to submission |
| trek_id | VARCHAR(50) UNIQUE | PTI ID (e.g., PTI240801) |
| submitter_* | Various | Submitter details |
| deal_for_type | ENUM | self/other_individual/entity |
| deal_for_name | VARCHAR(255) | Recipient name |
| deal_for_details | JSON | Additional recipient info |
| trek_from/to | VARCHAR(255) | Trek locations |
| pickup_location | VARCHAR(500) | Pickup address |
| departure/arrival_date | VARCHAR(100) | Schedule |
| duration | VARCHAR(50) | Trip duration |
| passengers | INT | Number of travelers |
| invoice_amount | DECIMAL(10,2) | Total amount |
| deal_closed | VARCHAR(100) | Deal closure time |
| vendor_id | VARCHAR(50) FK | Associated vendor |
| created_at | TIMESTAMP | Record creation |

### 4. sub_travelers
| Column | Type | Description |
|--------|------|-------------|
| id | INT AUTO_INCREMENT PK | Traveler ID |
| deal_id | INT FK | Reference to deal |
| name | VARCHAR(255) | Traveler name |
| age | INT | Traveler age |
| gender | ENUM | Male/Female/Other |
| created_at | TIMESTAMP | Record creation |

---

## 🚀 Backend API Endpoints

### Base URL: `http://localhost:8002/api`

### Health & Info
- `GET /api/health` - API health check

### Vendors
- `GET /api/vendors` - Get all vendors
- `GET /api/vendors/:id` - Get specific vendor

### Trek Submissions
- `GET /api/submissions` - Get all submissions
  - Query params: `vendorId`, `gender`, `search`
- `GET /api/submissions/:id` - Get specific submission

### Deals
- `POST /api/deals` - Create new deal
- `GET /api/deals` - Get all deals
  - Query params: `vendorId`
- `GET /api/deals/:id` - Get specific deal

---

## 🧪 Testing Backend

### Quick Test Commands

```bash
# Health check
curl http://localhost:8002/api/health

# Get all vendors
curl http://localhost:8002/api/vendors

# Get submissions for vendor v1
curl "http://localhost:8002/api/submissions?vendorId=v1"

# Get submissions by gender
curl "http://localhost:8002/api/submissions?gender=Female"

# Search submissions
curl "http://localhost:8002/api/submissions?search=Bangalore"

# Get all deals
curl http://localhost:8002/api/deals

# Get deals for vendor
curl "http://localhost:8002/api/deals?vendorId=v2"
```

### Run Full Test Suite
```bash
cd /app/backend
./test-api.sh
```

---

## 💾 Database Operations

### Initialize Database
```bash
cd /app/backend
node scripts/init-db.js
```

### Seed Data
```bash
cd /app/backend
node scripts/seed.js
```

### Check MySQL Status
```bash
service mariadb status
service mariadb start    # if not running
```

### Access MySQL CLI
```bash
mysql -u root -proot trek_vendor_db
```

---

## 🔧 Setup & Running

### Backend Setup
```bash
# 1. Navigate to backend
cd /app/backend

# 2. Install dependencies (already done)
npm install

# 3. Start MySQL
service mariadb start

# 4. Initialize database
node scripts/init-db.js

# 5. Seed data
node scripts/seed.js

# 6. Start server
node server.js
```

Server will be available at: http://localhost:8002

### Frontend (Already Running)
The frontend runs with Vite and uses mock data. It's **not connected to the backend yet**.

---

## 📊 Current Data

### 4 Vendors:
1. Hyderabad Treks (v1) - Hyderabad, Warangal, Nizamabad, Karimnagar
2. Bangalore Adventures (v2) - Bangalore, Mysore, Coorg, Chikmagalur
3. Vizag Mountain Trails (v3) - Visakhapatnam, Araku Valley, Rajahmundry, Kakinada
4. Secunderabad Treks (v4) - Secunderabad, Medak, Sangareddy, Hyderabad

### 10 Trek Submissions
All submissions are seeded in the database with customer details, trek preferences, and contact information.

---

## ⚠️ Important Notes

### 🔴 Frontend NOT Connected
- Frontend still uses mock data from `App.tsx`
- Backend is fully functional and tested
- Ready for integration when needed
- Mock data remains uncommented (as per user request)

### 🔒 Security (Production Checklist)
- [ ] Add authentication/authorization
- [ ] Implement rate limiting
- [ ] Add input validation & sanitization
- [ ] Use environment-specific configs
- [ ] Enable HTTPS
- [ ] Add SQL injection protection
- [ ] Implement CORS properly
- [ ] Add logging and monitoring

### 🐛 Known Issues
- Port 8001 was occupied by old FastAPI server (backend uses 8002)
- MariaDB used instead of MySQL (fully compatible)

---

## 📝 Next Steps for Integration

When ready to connect frontend to backend:

1. **Update API calls in components**
   - Replace mock data with API calls
   - Use `http://localhost:8002/api` as base URL

2. **Update App.tsx**
   - Replace `useState` with API fetching
   - Use `useEffect` for initial data load
   - Implement proper error handling

3. **Environment Configuration**
   - Add backend URL to frontend `.env`
   - Configure CORS in backend for frontend origin

4. **State Management**
   - Consider using React Query or SWR for data fetching
   - Implement optimistic updates

---

## 🛠️ Tech Stack Summary

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend Framework | React | 19.2.0 |
| Frontend Language | TypeScript | 5.8.2 |
| Frontend Build | Vite | 6.2.0 |
| Backend Runtime | Node.js | 20.x |
| Backend Framework | Express | 4.18.2 |
| Database | MariaDB | 10.11.14 |
| DB Client | mysql2 | 3.6.5 |

---

## 📞 Support & Documentation

- Backend README: `/app/backend/README.md`
- Test Script: `/app/backend/test-api.sh`
- Database Scripts: `/app/backend/scripts/`

---

**Status**: ✅ Backend fully implemented and tested
**Frontend**: ✅ Functioning with mock data
**Integration**: ⏳ Pending (as per requirements)
