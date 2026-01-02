import pool from '../config/database.js';

export const getAllVendors = async (req, res) => {
  try {
    const [vendors] = await pool.query('SELECT * FROM vendors ORDER BY name');
    
    // Parse JSON region field
    const formattedVendors = vendors.map(vendor => ({
      ...vendor,
      region: JSON.parse(vendor.region)
    }));
    
    res.json({
      success: true,
      data: formattedVendors
    });
  } catch (error) {
    console.error('Error fetching vendors:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch vendors',
      error: error.message
    });
  }
};

export const getVendorById = async (req, res) => {
  try {
    const { id } = req.params;
    const [vendors] = await pool.query('SELECT * FROM vendors WHERE id = ?', [id]);
    
    if (vendors.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Vendor not found'
      });
    }
    
    const vendor = {
      ...vendors[0],
      region: JSON.parse(vendors[0].region)
    };
    
    res.json({
      success: true,
      data: vendor
    });
  } catch (error) {
    console.error('Error fetching vendor:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch vendor',
      error: error.message
    });
  }
};
