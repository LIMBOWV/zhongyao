const pool = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  static async register(username, password) {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashed]
    );
    return result.insertId;
  }

  static async findByUsername(username) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
  }

  static async comparePassword(inputPass, hash) {
    return bcrypt.compare(inputPass, hash);
  }
}

module.exports = User;