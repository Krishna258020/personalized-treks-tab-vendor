import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const mockVendors = [
  { id: 'v1', name: 'Hyderabad Treks', region: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'] },
  { id: 'v2', name: 'Bangalore Adventures', region: ['Bangalore', 'Mysore', 'Coorg', 'Chikmagalur'] },
  { id: 'v3', name: 'Vizag Mountain Trails', region: ['Visakhapatnam', 'Araku Valley', 'Rajahmundry', 'Kakinada'] },
  { id: 'v4', name: 'Secunderabad Treks', region: ['Secunderabad', 'Medak', 'Sangareddy', 'Hyderabad'] },
];

const mockTrekSubmissions = [
  { id: 1, submittedAt: '13 Nov 2025, 11:20 am', user: { id: 'CUST008', name: 'Aditi Rao', age: 42, gender: 'Female' }, contact: { phone: '7766554433', email: 'aditi.r@example.com' }, trekDetails: { from: 'Bangalore', to: 'Coorg', state: 'Karnataka' }, preferredDate: '2025-12-27' },
  { id: 2, submittedAt: '13 Nov 2025, 9:15 am', user: { id: 'CUST001', name: 'Aanya Sharma', age: 28, gender: 'Female' }, contact: { phone: '9876543210', email: 'aanya.s@example.in' }, trekDetails: { from: 'Delhi', to: 'Shimla', state: 'Delhi' }, preferredDate: '2025-12-02' },
  { id: 3, submittedAt: '12 Nov 2025, 4:55 pm', user: { id: 'CUST009', name: 'Arjun Reddy', age: 38, gender: 'Male' }, contact: { phone: '6655443322', email: 'arjun.r@example.com' }, trekDetails: { from: 'Hyderabad', to: 'Ananthagiri Hills', state: 'Telangana' }, preferredDate: '2025-11-27' },
  { id: 4, submittedAt: '12 Nov 2025, 1:10 pm', user: { id: 'CUST002', name: 'Rohan Mehta', age: 34, gender: 'Male' }, contact: { phone: '9123456789', email: 'rohan.m@example.in' }, trekDetails: { from: 'Mumbai', to: 'Lonavala', state: 'Maharashtra' }, preferredDate: '2025-11-15' },
  { id: 5, submittedAt: '11 Nov 2025, 10:05 am', user: { id: 'CUST015', name: 'Priya Patel', age: 29, gender: 'Female' }, contact: { phone: '8887776665', email: 'priya.p@example.com' }, trekDetails: { from: 'Visakhapatnam', to: 'Araku Valley', state: 'Andhra Pradesh' }, preferredDate: '2026-01-15' },
  { id: 6, submittedAt: '11 Nov 2025, 9:30 am', user: { id: 'CUST016', name: 'Vikram Singh', age: 45, gender: 'Male' }, contact: { phone: '7778889990', email: 'vikram.s@example.com' }, trekDetails: { from: 'Bangalore', to: 'Chikmagalur', state: 'Karnataka' }, preferredDate: '2025-12-20' },
  { id: 7, submittedAt: '10 Nov 2025, 3:45 pm', user: { id: 'CUST021', name: 'Kavya Iyer', age: 31, gender: 'Female' }, contact: { phone: '9988776655', email: 'kavya.i@example.com' }, trekDetails: { from: 'Warangal', to: 'Pakhal Lake', state: 'Telangana' }, preferredDate: '2025-11-30' },
  { id: 8, submittedAt: '10 Nov 2025, 11:00 am', user: { id: 'CUST022', name: 'Suresh Kumar', age: 52, gender: 'Male'}, contact: { phone: '9876501234', email: 'suresh.k@example.com'}, trekDetails: {from: 'Secunderabad', to: 'Nagarjuna Sagar', state: 'Telangana'}, preferredDate: '2025-12-10'},
  { id: 9, submittedAt: '9 Nov 2025, 5:00 pm', user: { id: 'CUST025', name: 'Deepika Rao', age: 26, gender: 'Female'}, contact: { phone: '8765432109', email: 'deepika.r@example.com'}, trekDetails: {from: 'Mysore', to: 'Ooty', state: 'Karnataka'}, preferredDate: '2026-01-05'},
  { id: 10, submittedAt: '9 Nov 2025, 2:30 pm', user: { id: 'CUST030', name: 'Amit Verma', age: 39, gender: 'Male' }, contact: { phone: '7654321098', email: 'amit.v@example.com' }, trekDetails: { from: 'Araku Valley', to: 'Borra Caves', state: 'Andhra Pradesh' }, preferredDate: '2025-12-18'},
];

async function seedDatabase() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'root',
      database: process.env.DB_NAME || 'trek_vendor_db',
      port: process.env.DB_PORT || 3306
    });

    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await connection.query('DELETE FROM sub_travelers');
    await connection.query('DELETE FROM completed_deals');
    await connection.query('DELETE FROM trek_submissions');
    await connection.query('DELETE FROM vendors');
    
    console.log('🧹 Cleared existing data');

    // Seed Vendors
    for (const vendor of mockVendors) {
      await connection.query(
        'INSERT INTO vendors (id, name, region) VALUES (?, ?, ?)',
        [vendor.id, vendor.name, JSON.stringify(vendor.region)]
      );
    }
    console.log(`✅ Seeded ${mockVendors.length} vendors`);

    // Seed Trek Submissions
    for (const submission of mockTrekSubmissions) {
      await connection.query(
        `INSERT INTO trek_submissions 
        (id, submitted_at, user_id, user_name, user_age, user_gender, 
         contact_phone, contact_email, trek_from, trek_to, trek_state, preferred_date) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          submission.id,
          submission.submittedAt,
          submission.user.id,
          submission.user.name,
          submission.user.age,
          submission.user.gender,
          submission.contact.phone,
          submission.contact.email,
          submission.trekDetails.from,
          submission.trekDetails.to,
          submission.trekDetails.state,
          submission.preferredDate
        ]
      );
    }
    console.log(`✅ Seeded ${mockTrekSubmissions.length} trek submissions`);

    console.log('🎉 Database seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedDatabase();
