# Trek Vendor Backend - Node.js + MySQL

## Overview
This is a REST API backend for the Trek Vendor Panel application built with Node.js, Express, and MySQL.

## Tech Stack
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: MySQL (MariaDB)
- **Database Client**: mysql2

## Database Schema

### Tables
1. **vendors** - Stores vendor information
   - id (VARCHAR, PRIMARY KEY)
   - name (VARCHAR)
   - region (JSON array)

2. **trek_submissions** - Customer trek requests
   - id (INT, AUTO_INCREMENT, PRIMARY KEY)
   - User details (user_id, user_name, user_age, user_gender)
   - Contact info (contact_phone, contact_email)
   - Trek details (trek_from, trek_to, trek_state, preferred_date)

3. **completed_deals** - Closed trek deals
   - Submitter details
   - Deal recipient info (self/other individual/entity)
   - Trek and schedule details
   - Invoice information
   - Foreign key to vendors

4. **sub_travelers** - Additional passengers
   - Foreign key to completed_deals
   - Passenger details (name, age, gender)

## Setup Instructions

### 1. Install Dependencies
```bash
cd /app/backend
npm install
```

### 2. Configure Environment
Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=trek_vendor_db
DB_PORT=3306
PORT=8001
```

### 3. Initialize Database
```bash
npm run init-db
# or
node scripts/init-db.js
```

### 4. Seed Database
```bash
npm run seed
# or
node scripts/seed.js
```

### 5. Start Server
```bash
npm start
# or
node server.js
```

Server will run on: http://localhost:8001

## API Endpoints

### Health Check
- `GET /api/health` - Check API status

### Vendors
- `GET /api/vendors` - Get all vendors
- `GET /api/vendors/:id` - Get vendor by ID

### Trek Submissions
- `GET /api/submissions` - Get all submissions
  - Query params: `vendorId`, `gender`, `search`
- `GET /api/submissions/:id` - Get submission by ID

### Deals
- `POST /api/deals` - Create new deal
- `GET /api/deals` - Get all deals
  - Query params: `vendorId`, `status`
- `GET /api/deals/:id` - Get deal by ID

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error (dev mode only)"
}
```

## Testing Endpoints

### Test with curl:

```bash
# Health check
curl http://localhost:8001/api/health

# Get all vendors
curl http://localhost:8001/api/vendors

# Get submissions for specific vendor
curl "http://localhost:8001/api/submissions?vendorId=v1"

# Get deals for vendor
curl "http://localhost:8001/api/deals?vendorId=v1"
```

## Important Notes

⚠️ **Frontend Connection**: The backend is fully functional but **NOT connected to the frontend yet**. The frontend still uses mock data.

🔒 **Security**: This is a development setup. For production:
- Add authentication/authorization
- Implement rate limiting
- Add input validation
- Use environment-specific configs
- Enable HTTPS

📝 **Database**: Uses MariaDB (MySQL-compatible). Make sure the service is running:
```bash
service mariadb status
service mariadb start  # if not running
```

## Project Structure
```
backend/
├── server.js              # Main Express server
├── config/
│   └── database.js        # MySQL connection pool
├── controllers/
│   ├── vendorController.js
│   ├── submissionController.js
│   └── dealController.js
├── routes/
│   ├── vendorRoutes.js
│   ├── submissionRoutes.js
│   └── dealRoutes.js
├── scripts/
│   ├── init-db.js         # Database initialization
│   └── seed.js            # Data seeding
├── package.json
└── .env
```

## Next Steps
1. Test all API endpoints
2. Add more filtering options
3. Implement pagination
4. Add authentication
5. Connect frontend to backend (when ready)
