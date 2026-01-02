import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function initializeDatabase() {
  try {
    // Connect without database first
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'root',
      port: process.env.DB_PORT || 3306
    });

    console.log('📦 Creating database if not exists...');
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'trek_vendor_db'}`);
    await connection.query(`USE ${process.env.DB_NAME || 'trek_vendor_db'}`);

    console.log('📝 Creating tables...');

    // Vendors table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS vendors (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        region JSON NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Trek submissions table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS trek_submissions (
        id INT PRIMARY KEY AUTO_INCREMENT,
        submitted_at VARCHAR(100) NOT NULL,
        user_id VARCHAR(50) NOT NULL,
        user_name VARCHAR(255) NOT NULL,
        user_age INT NOT NULL,
        user_gender ENUM('Male', 'Female', 'Other') NOT NULL,
        contact_phone VARCHAR(20) NOT NULL,
        contact_email VARCHAR(255) NOT NULL,
        trek_from VARCHAR(255) NOT NULL,
        trek_to VARCHAR(255) NOT NULL,
        trek_state VARCHAR(255) NOT NULL,
        preferred_date DATE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Completed deals table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS completed_deals (
        id INT PRIMARY KEY AUTO_INCREMENT,
        submission_id INT,
        submitted_at VARCHAR(100) NOT NULL,
        trek_id VARCHAR(50) NOT NULL UNIQUE,
        
        submitter_name VARCHAR(255) NOT NULL,
        submitter_age INT NOT NULL,
        submitter_gender ENUM('Male', 'Female', 'Other') NOT NULL,
        submitter_id VARCHAR(50) NOT NULL,
        submitter_phone VARCHAR(20) NOT NULL,
        submitter_email VARCHAR(255) NOT NULL,
        
        deal_for_type ENUM('self', 'other_individual', 'entity') NOT NULL,
        deal_for_name VARCHAR(255) NOT NULL,
        deal_for_details JSON,
        
        trek_from VARCHAR(255) NOT NULL,
        trek_to VARCHAR(255) NOT NULL,
        pickup_location VARCHAR(500) NOT NULL,
        departure_date VARCHAR(100) NOT NULL,
        arrival_date VARCHAR(100) NOT NULL,
        duration VARCHAR(50) NOT NULL,
        passengers INT NOT NULL,
        invoice_amount DECIMAL(10, 2) NOT NULL,
        deal_closed VARCHAR(100) NOT NULL,
        vendor_id VARCHAR(50) NOT NULL,
        
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vendor_id) REFERENCES vendors(id)
      )
    `);

    // Sub travelers table (for multiple passengers)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS sub_travelers (
        id INT PRIMARY KEY AUTO_INCREMENT,
        deal_id INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        age INT NOT NULL,
        gender ENUM('Male', 'Female', 'Other') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (deal_id) REFERENCES completed_deals(id) ON DELETE CASCADE
      )
    `);

    console.log('✅ Database initialized successfully!');
    await connection.end();
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
}

initializeDatabase();
