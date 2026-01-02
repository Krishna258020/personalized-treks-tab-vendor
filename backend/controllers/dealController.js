import pool from '../config/database.js';

export const createDeal = async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const dealData = req.body;
    
    // Insert completed deal
    const [result] = await connection.query(
      `INSERT INTO completed_deals 
      (submission_id, submitted_at, trek_id, submitter_name, submitter_age, submitter_gender, 
       submitter_id, submitter_phone, submitter_email, deal_for_type, deal_for_name, 
       deal_for_details, trek_from, trek_to, pickup_location, departure_date, arrival_date, 
       duration, passengers, invoice_amount, deal_closed, vendor_id) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        dealData.submissionId,
        dealData.submittedAt,
        dealData.trekId,
        dealData.submitterDetails.name,
        dealData.submitterDetails.age,
        dealData.submitterDetails.gender,
        dealData.submitterDetails.id,
        dealData.submitterDetails.phone,
        dealData.submitterDetails.email,
        dealData.dealFor.type,
        dealData.dealFor.name,
        JSON.stringify(dealData.dealFor.details || {}),
        dealData.from,
        dealData.to,
        dealData.pickupLocation,
        dealData.departureDate,
        dealData.arrivalDate,
        dealData.duration,
        dealData.passengers,
        dealData.invoiceAmount,
        dealData.dealClosed,
        dealData.vendorId
      ]
    );
    
    const dealId = result.insertId;
    
    // Insert sub travelers if any
    if (dealData.subTravelers && dealData.subTravelers.length > 0) {
      for (const traveler of dealData.subTravelers) {
        await connection.query(
          'INSERT INTO sub_travelers (deal_id, name, age, gender) VALUES (?, ?, ?, ?)',
          [dealId, traveler.name, traveler.age, traveler.gender]
        );
      }
    }
    
    await connection.commit();
    
    res.status(201).json({
      success: true,
      message: 'Deal created successfully',
      data: { dealId }
    });
  } catch (error) {
    await connection.rollback();
    console.error('Error creating deal:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create deal',
      error: error.message
    });
  } finally {
    connection.release();
  }
};

export const getDeals = async (req, res) => {
  try {
    const { vendorId, status } = req.query;
    
    let query = `
      SELECT cd.*, 
             (SELECT JSON_ARRAYAGG(
               JSON_OBJECT('name', st.name, 'age', st.age, 'gender', st.gender)
             ) FROM sub_travelers st WHERE st.deal_id = cd.id) as sub_travelers
      FROM completed_deals cd
      WHERE 1=1
    `;
    const params = [];
    
    if (vendorId) {
      query += ' AND cd.vendor_id = ?';
      params.push(vendorId);
    }
    
    query += ' ORDER BY cd.created_at DESC';
    
    const [deals] = await pool.query(query, params);
    
    // Format response
    const formattedDeals = deals.map(deal => ({
      id: deal.id,
      submittedAt: deal.submitted_at,
      trekId: deal.trek_id,
      submitterDetails: {
        name: deal.submitter_name,
        age: deal.submitter_age,
        gender: deal.submitter_gender,
        id: deal.submitter_id,
        phone: deal.submitter_phone,
        email: deal.submitter_email
      },
      dealFor: {
        type: deal.deal_for_type,
        name: deal.deal_for_name,
        details: JSON.parse(deal.deal_for_details || '{}')
      },
      from: deal.trek_from,
      to: deal.trek_to,
      pickupLocation: deal.pickup_location,
      departureDate: deal.departure_date,
      arrivalDate: deal.arrival_date,
      duration: deal.duration,
      passengers: deal.passengers,
      invoiceAmount: parseFloat(deal.invoice_amount),
      dealClosed: deal.deal_closed,
      vendorId: deal.vendor_id,
      subTravelers: deal.sub_travelers ? JSON.parse(deal.sub_travelers) : []
    }));
    
    res.json({
      success: true,
      data: formattedDeals
    });
  } catch (error) {
    console.error('Error fetching deals:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch deals',
      error: error.message
    });
  }
};

export const getDealById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const query = `
      SELECT cd.*, 
             (SELECT JSON_ARRAYAGG(
               JSON_OBJECT('name', st.name, 'age', st.age, 'gender', st.gender)
             ) FROM sub_travelers st WHERE st.deal_id = cd.id) as sub_travelers
      FROM completed_deals cd
      WHERE cd.id = ?
    `;
    
    const [deals] = await pool.query(query, [id]);
    
    if (deals.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }
    
    const deal = deals[0];
    const formattedDeal = {
      id: deal.id,
      submittedAt: deal.submitted_at,
      trekId: deal.trek_id,
      submitterDetails: {
        name: deal.submitter_name,
        age: deal.submitter_age,
        gender: deal.submitter_gender,
        id: deal.submitter_id,
        phone: deal.submitter_phone,
        email: deal.submitter_email
      },
      dealFor: {
        type: deal.deal_for_type,
        name: deal.deal_for_name,
        details: JSON.parse(deal.deal_for_details || '{}')
      },
      from: deal.trek_from,
      to: deal.trek_to,
      pickupLocation: deal.pickup_location,
      departureDate: deal.departure_date,
      arrivalDate: deal.arrival_date,
      duration: deal.duration,
      passengers: deal.passengers,
      invoiceAmount: parseFloat(deal.invoice_amount),
      dealClosed: deal.deal_closed,
      vendorId: deal.vendor_id,
      subTravelers: deal.sub_travelers ? JSON.parse(deal.sub_travelers) : []
    };
    
    res.json({
      success: true,
      data: formattedDeal
    });
  } catch (error) {
    console.error('Error fetching deal:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch deal',
      error: error.message
    });
  }
};
