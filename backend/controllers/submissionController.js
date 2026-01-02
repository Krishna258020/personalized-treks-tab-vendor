import pool from '../config/database.js';

export const getAllSubmissions = async (req, res) => {
  try {
    const { vendorId, gender, search } = req.query;
    
    let query = 'SELECT * FROM trek_submissions WHERE 1=1';
    const params = [];
    
    // Filter by vendor region
    if (vendorId) {
      const [vendors] = await pool.query('SELECT region FROM vendors WHERE id = ?', [vendorId]);
      if (vendors.length > 0) {
        const regions = JSON.parse(vendors[0].region);
        query += ' AND trek_from IN (?)';
        params.push(regions);
      }
    }
    
    // Filter by gender
    if (gender && gender !== 'All') {
      query += ' AND user_gender = ?';
      params.push(gender);
    }
    
    // Search filter
    if (search) {
      query += ' AND (user_name LIKE ? OR user_id LIKE ? OR trek_from LIKE ? OR trek_to LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }
    
    query += ' ORDER BY created_at DESC';
    
    const [submissions] = await pool.query(query, params);
    
    // Format response to match frontend structure
    const formattedSubmissions = submissions.map(sub => ({
      id: sub.id,
      submittedAt: sub.submitted_at,
      user: {
        id: sub.user_id,
        name: sub.user_name,
        age: sub.user_age,
        gender: sub.user_gender
      },
      contact: {
        phone: sub.contact_phone,
        email: sub.contact_email
      },
      trekDetails: {
        from: sub.trek_from,
        to: sub.trek_to,
        state: sub.trek_state
      },
      preferredDate: sub.preferred_date
    }));
    
    res.json({
      success: true,
      data: formattedSubmissions
    });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch submissions',
      error: error.message
    });
  }
};

export const getSubmissionById = async (req, res) => {
  try {
    const { id } = req.params;
    const [submissions] = await pool.query('SELECT * FROM trek_submissions WHERE id = ?', [id]);
    
    if (submissions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found'
      });
    }
    
    const sub = submissions[0];
    const formattedSubmission = {
      id: sub.id,
      submittedAt: sub.submitted_at,
      user: {
        id: sub.user_id,
        name: sub.user_name,
        age: sub.user_age,
        gender: sub.user_gender
      },
      contact: {
        phone: sub.contact_phone,
        email: sub.contact_email
      },
      trekDetails: {
        from: sub.trek_from,
        to: sub.trek_to,
        state: sub.trek_state
      },
      preferredDate: sub.preferred_date
    };
    
    res.json({
      success: true,
      data: formattedSubmission
    });
  } catch (error) {
    console.error('Error fetching submission:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch submission',
      error: error.message
    });
  }
};
