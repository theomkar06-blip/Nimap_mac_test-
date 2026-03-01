// ============================================================
// routes/products.js — Product CRUD & Server-side Pagination
// All routes are prefixed with /api/products
//
// GET    /api/products?page=1&pageSize=10  → list (paginated)
// GET    /api/products/:id                 → get one
// POST   /api/products                     → create
// PUT    /api/products/:id                 → update
// DELETE /api/products/:id                 → delete
// ============================================================

const express = require('express');
const router = express.Router();
const db = require('../config/db'); // MySQL promise pool

// Helper to handle try/catch blocks cleanly
const fail = (res, err) => res.status(500).json({ success: false, message: err.message });

// Helper to check if a category exists before assigning a product to it
const checkCategory = async (id) => (await db.query('SELECT id FROM categories WHERE id=?', [id]))[0].length > 0;

// ---------- GET PAGINATED (with Category Join) ----------
router.get('/', async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const pageSize = Math.max(1, parseInt(req.query.pageSize) || 10);
        const offset = (page - 1) * pageSize;

        // 1. Get total count for pagination metadata
        const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM products p JOIN categories c ON p.category_id=c.id');

        // 2. Fetch exactly "pageSize" rows, skipping "offset" rows.
        // JOIN is used to grab the readable category_name instead of just the ID.
        const [rows] = await db.query(`
      SELECT p.id AS productId, p.name AS productName, p.category_id AS categoryId, c.name AS categoryName 
      FROM products p JOIN categories c ON p.category_id = c.id 
      ORDER BY p.id DESC LIMIT ? OFFSET ?`,
            [pageSize, offset]
        );

        // Return data AND pagination info to the frontend
        res.json({
            success: true, data: rows,
            pagination: {
                page, pageSize, total,
                totalPages: Math.ceil(total / pageSize),
                hasPrev: page > 1,
                hasNext: page < Math.ceil(total / pageSize)
            }
        });
    } catch (err) { fail(res, err); }
});

// ---------- GET ONE ----------
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT p.id AS productId, p.name AS productName, p.category_id AS categoryId, c.name AS categoryName 
      FROM products p JOIN categories c ON p.category_id = c.id WHERE p.id = ?`,
            [req.params.id]
        );
        if (!rows.length) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: rows[0] });
    } catch (err) { fail(res, err); }
});

// ---------- CREATE ----------
router.post('/', async (req, res) => {
    const { name, category_id } = req.body;
    if (!name?.trim() || !category_id) return res.status(400).json({ success: false, message: 'Name & category required' });
    try {
        if (!(await checkCategory(category_id))) return res.status(400).json({ success: false, message: 'Invalid category' });
        const [r] = await db.query('INSERT INTO products (name, category_id) VALUES (?, ?)', [name.trim(), category_id]);
        res.status(201).json({ success: true, message: 'Created' });
    } catch (err) { fail(res, err); }
});

// ---------- UPDATE ----------
router.put('/:id', async (req, res) => {
    const { name, category_id } = req.body;
    if (!name?.trim() || !category_id) return res.status(400).json({ success: false, message: 'Name & category required' });
    try {
        if (!(await checkCategory(category_id))) return res.status(400).json({ success: false, message: 'Invalid category' });
        const [r] = await db.query('UPDATE products SET name=?, category_id=? WHERE id=?', [name.trim(), category_id, req.params.id]);
        if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, message: 'Updated' });
    } catch (err) { fail(res, err); }
});

// ---------- DELETE ----------
router.delete('/:id', async (req, res) => {
    try {
        const [r] = await db.query('DELETE FROM products WHERE id=?', [req.params.id]);
        if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, message: 'Deleted' });
    } catch (err) { fail(res, err); }
});

module.exports = router;
