const db = require('../db');

exports.findByUsername  = async (userid) => {
  const [rows] = await db.query('SELECT * FROM employees WHERE id = ?', [userid]);
  return rows[0];
};