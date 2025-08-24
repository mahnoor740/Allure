const db = require('../DbSetup/MySqlConnection');

// Basic Perfume APIs
// Get all perfumes
// exports.getAllPerfumes = async (req, res) => {
//   try {
//     console.log('Fetching all perfumes...');
//     const [results] = await db.query('SELECT * FROM perfumes');
//     res.json(results); // This sends the data as JSON to the frontend
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
exports.getAllPerfumes = async (req, res) => {
  try {
    const { gender } = req.query;

    let query = 'SELECT * FROM perfumes';
    const params = [];

    // Agar URL mein gender diya gaya ho (jaise ?gender=men)
    if (gender) {
      query += ' WHERE target_gender = ?';
      params.push(gender);
    }

    const [rows] = await db.execute(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch perfumes' });
  }
},



exports.getPerfumeById = async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await db.query('SELECT * FROM perfumes WHERE id = ?', [id]);
    if (results.length === 0) return res.status(404).json({ error: 'Perfume not found' });
    res.json(results[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createPerfume = async (req, res) => {
  try {
    const {
      name, categories, rating, price,
      perfume_des, allergens, target_gender,
      image_url = null // ✅ default to null if undefined
    } = req.body;

    const [results] = await db.query(
      'INSERT INTO perfumes (name, categories, price, rating, perfume_des, allergens, target_gender, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, categories, price, rating, perfume_des, allergens, target_gender, image_url]
    );

    res.status(201).json({ message: 'Perfume added', id: results.insertId });
  } catch (err) {
    console.error("Error in createPerfume:", err);
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};


exports.updatePerfume = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, categories, price, rating, perfume_des, allergens, target_gender } = req.body;

    const [result] = await db.query(
      `UPDATE perfumes 
       SET name = ?, categories = ?, price = ?, rating = ?, perfume_des = ?, allergens = ?, target_gender = ? 
       WHERE perfume_id = ?`,
      [name, categories, price, rating, perfume_des, allergens, target_gender, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `No perfume found with ID ${id}` });
    }

    res.json({
      message: 'Perfume updated successfully',
      updatedPerfume: { id, name, categories, price, rating, perfume_des, allergens, target_gender },
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update perfume', details: err.message });
  }
};

exports.deletePerfume = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM perfumes WHERE perfume_id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'No perfume found with that ID' });
    }
    res.json({ message: 'Perfume deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Custom Perfume APIs


exports.getAllCustomPerfumeRequests = async (req, res) => {
  try {
    const [results] = await db.query('SELECT * FROM custom_perfume_requests');
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getCustomPerfumeRequestById = async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await db.query('SELECT * FROM custom_perfume_requests WHERE request_id = ?', [id]);
    if (results.length === 0) {
      return res.status(404).json({ error: 'Custom perfume request not found' });
    }
    res.json(results[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createCustomPerfumeRequest = async (req, res) => {
  try {
    const {
      user_id,
      order_id,
      base_scent_category,
      intensity_level,
      bottle_style,
      status,
      customer_instructions,
      perfume_name,
      top_notes,
      middle_notes,
      base_notes,
      bottle_color,
      budget,
      engraving,
      fragrance_mood // keep the name matching the database column
    } = req.body;

    const [results] = await db.query(
      `INSERT INTO custom_perfume_requests (
        user_id,
        order_id,
        request_date,
        base_scent_category,
        intensity_level,
        bottle_style,
        status,
        customer_instructions,
        perfume_name,
        top_notes,
        middle_notes,
        base_notes,
        bottle_color,
        budget,
        engraving,
        fragrance_mood
      ) VALUES (?, ?, NOW(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        order_id,
        base_scent_category,
        intensity_level,
        bottle_style,
        status,
        customer_instructions,
        perfume_name,
        top_notes,
        middle_notes,
        base_notes,
        bottle_color,
        budget,
        engraving,
        fragrance_mood
      ]
    );

    res.status(201).json({ id: results.insertId });
  } catch (err) {
    console.error('❌ Failed to insert custom perfume request:', err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.updateCustomPerfumeRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      user_id, order_id, perfume_name, base_scent_category, top_notes, middle_notes,
      base_notes, bottle_color, budget, engraving, fragrance_mood, intensity_level,
      bottle_style, status, customer_instructions
    } = req.body;

    const [result] = await db.query(
      `UPDATE custom_perfume_requests 
      SET 
        user_id = ?, order_id = ?, perfume_name = ?, base_scent_category = ?, 
        top_notes = ?, middle_notes = ?, base_notes = ?, bottle_color = ?, 
        budget = ?, engraving = ?, fragrance_mood = ?, intensity_level = ?, 
        bottle_style = ?, status = ?, customer_instructions = ? 
      WHERE request_id = ?`,
      [
        user_id, order_id, perfume_name, base_scent_category, top_notes, middle_notes,
        base_notes, bottle_color, budget, engraving, fragrance_mood, intensity_level,
        bottle_style, status, customer_instructions, id
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `No custom perfume request found with ID ${id}` });
    }

    res.json({
      message: 'Custom perfume request updated successfully',
      updatedRequest: {
        id,
        user_id,
        order_id,
        perfume_name,
        base_scent_category,
        top_notes,
        middle_notes,
        base_notes,
        bottle_color,
        budget,
        engraving,
        fragrance_mood,
        intensity_level,
        bottle_style,
        status,
        customer_instructions,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update custom perfume request', details: err.message });
  }
};

exports.deleteCustomPerfumeRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM custom_perfume_requests WHERE request_id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'No custom perfume request found with that ID' });
    }
    res.json({ message: 'Custom perfume request deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
