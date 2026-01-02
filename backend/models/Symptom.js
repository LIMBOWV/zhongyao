// models/Symptom.js
const pool = require('../config/db');

class Symptom {
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM symptoms ORDER BY id');
    return rows;
  }

  static async create(name, description = '') {
    const [result] = await pool.execute(
      'INSERT INTO symptoms (name, description) VALUES (?, ?)',
      [name, description]
    );
    return result.insertId;
  }

  static async delete(id) {
    await pool.execute('DELETE FROM symptoms WHERE id = ?', [id]);
  }
}

module.exports = Symptom;