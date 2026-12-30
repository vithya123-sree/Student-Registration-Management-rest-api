const express = require('express');
const { pool } = require('../config/db');
const router = express.Router();

const fields = ['student_code','full_name','email','phone','department','course','year_level','status','avatar_color'];
function validate(body, partial = false) {
  const required = ['student_code','full_name','email','department','course','year_level'];
  if (!partial) {
    const missing = required.filter(key => body[key] === undefined || String(body[key]).trim() === '');
    if (missing.length) return `Required fields missing: ${missing.join(', ')}`;
  }
  if (body.email && !/^\S+@\S+\.\S+$/.test(body.email)) return 'Enter a valid email address.';
  if (body.year_level !== undefined && (!Number.isInteger(Number(body.year_level)) || Number(body.year_level) < 1 || Number(body.year_level) > 5)) return 'Year level must be a number from 1 to 5.';
  if (body.status && !['Active','Inactive','Graduated'].includes(body.status)) return 'Status must be Active, Inactive or Graduated.';
  return null;
}

// GET /api/students?search=&status=&department=&page=1&limit=10
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 100));
    const offset = (page - 1) * limit;
    const conditions = [], params = [];
    if (req.query.search) {
      conditions.push('(full_name LIKE ? OR student_code LIKE ? OR email LIKE ? OR department LIKE ?)');
      const term = `%${req.query.search}%`; params.push(term, term, term, term);
    }
    if (req.query.status) { conditions.push('status = ?'); params.push(req.query.status); }
    if (req.query.department) { conditions.push('department = ?'); params.push(req.query.department); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.query(`SELECT * FROM students ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`, [...params, limit, offset]);
    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM students ${where}`, params);
    res.json({ success: true, data: rows, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
});

// GET /api/students/stats
router.get('/stats', async (req, res, next) => {
  try {
    const [[summary]] = await pool.query(`SELECT COUNT(*) AS total, SUM(status='Active') AS active, SUM(status='Inactive') AS inactive, SUM(status='Graduated') AS graduated FROM students`);
    const [departments] = await pool.query('SELECT department, COUNT(*) AS count FROM students GROUP BY department ORDER BY count DESC');
    res.json({ success: true, data: { ...summary, departments } });
  } catch (err) { next(err); }
});

// GET /api/students/:id
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Student not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
});

// POST /api/students
router.post('/', async (req, res, next) => {
  try {
    const error = validate(req.body); if (error) return res.status(400).json({ success: false, message: error });
    const data = Object.fromEntries(fields.filter(key => req.body[key] !== undefined).map(key => [key, req.body[key]]));
    const [result] = await pool.query('INSERT INTO students SET ?', [data]);
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Student registered successfully.', data: rows[0] });
  } catch (err) { next(err); }
});

// PUT /api/students/:id
router.put('/:id', async (req, res, next) => {
  try {
    const error = validate(req.body, true); if (error) return res.status(400).json({ success: false, message: error });
    const data = Object.fromEntries(fields.filter(key => req.body[key] !== undefined).map(key => [key, req.body[key]]));
    if (!Object.keys(data).length) return res.status(400).json({ success: false, message: 'Provide at least one field to update.' });
    const [result] = await pool.query('UPDATE students SET ? WHERE id = ?', [data, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Student not found.' });
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Student updated successfully.', data: rows[0] });
  } catch (err) { next(err); }
});

// DELETE /api/students/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Student not found.' });
    res.json({ success: true, message: 'Student deleted successfully.' });
  } catch (err) { next(err); }
});
module.exports = router;
