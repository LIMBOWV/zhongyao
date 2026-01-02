//../models/Herb.js
const pool = require('../config/db');

class Herb {
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM herbs ORDER BY id DESC');
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute('SELECT * FROM herbs WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    // 1. 参数非空校验（避免必填字段缺失）
    const { name, latin_name, origin, properties, usage: herbUsage } = data;
    if (!name || !latin_name) { // 假设name和latin_name是必填字段
      throw new Error('中药名称和拉丁名不能为空');
    }
    // 2. 使用反引号`包裹关键字usage，避免冲突
    const [result] = await pool.execute(
      'INSERT INTO herbs (name, latin_name, origin, properties, `usage`) VALUES (?, ?, ?, ?, ?)',
      [name, latin_name, origin || '', properties || '', herbUsage || ''] // 给可选字段设置默认空字符串
    );
    return result.insertId;
  }

  static async update(id, data) {
    // 1. 参数非空校验
    const { name, latin_name, origin, properties, usage: herbUsage } = data;
    if (!id || !name || !latin_name) {
      throw new Error('中药ID、名称和拉丁名不能为空');
    }
    // 2. 使用反引号`包裹关键字usage，避免冲突
    await pool.execute(
      `UPDATE herbs SET name=?, latin_name=?, origin=?, properties=?, \`usage\`=? WHERE id=?`,
      [name, latin_name, origin || '', properties || '', herbUsage || '', id]
    );
	 // // 临时硬编码参数（替换原有逻辑）
	 // await pool.execute(
	 //   `UPDATE herbs SET name=?, latin_name=?, origin=?, properties=?, \`usage\`=? WHERE id=?`,
	 //   ['测试名称', '测试拉丁名', '测试产地', '测试性味', '测试功效', 9] // 硬编码值+id=9
	 // );
  }

  static async delete(id) {
    if (!id) {
      throw new Error('中药ID不能为空');
    }
    await pool.execute('DELETE FROM herbs WHERE id = ?', [id]);
  }
}

module.exports = Herb;