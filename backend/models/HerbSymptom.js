// models/HerbSymptom.js
const pool = require('../config/db');

class HerbSymptom {
  // 获取所有搭配（带中药和症状名称）
  static async getAllWithDetails() {
    const [rows] = await pool.execute(`
      SELECT 
        hs.herb_id,
        hs.symptom_id,
        hs.combination_notes,
        h.name AS herb_name,
        s.name AS symptom_name
      FROM herb_symptom hs
      JOIN herbs h ON hs.herb_id = h.id
      JOIN symptoms s ON hs.symptom_id = s.id
      ORDER BY s.name, h.name
    `);
    return rows;
  }

  // 添加关联
 static async create(data) {
   const herb_id = Number(data.herb_id);
   const symptom_id = Number(data.symptom_id);
   const combination_notes = data.combination_notes || '';
   await pool.execute(
     'INSERT INTO herb_symptom (herb_id, symptom_id, combination_notes) VALUES (?, ?, ?)',
     [herb_id, symptom_id, combination_notes]
   );
 }

  // 删除关联（通过 herb_id + symptom_id）
  static async delete(herb_id, symptom_id) {
    await pool.execute(
      'DELETE FROM herb_symptom WHERE herb_id = ? AND symptom_id = ?',
      [herb_id, symptom_id]
    );
  }
}

module.exports = HerbSymptom;