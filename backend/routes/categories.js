// ============================================================
// routes/categories.js — Category CRUD API
// All routes are prefixed with /api/categories (set in server.js)
//
// GET    /api/categories       → list all
// GET    /api/categories/:id   → single record
// POST   /api/categories       → create
// PUT    /api/categories/:id   → update
// DELETE /api/categories/:id   → delete
// ============================================================

const express = require('express');
const router = express.Router();
const db = require('../config/db'); // MySQL pool

// Helper: send a 500 error — avoids repeating try/catch boilerplate
const fail = (res, err) => res.status(500).json({ success: false, message: err.message });

// ---------- GET ALL ----------
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM categories ORDER BY id DESC');
        res.json({ success: true, data: rows });
    } catch (err) { fail(res, err); }
});

// ---------- GET ONE ----------
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: rows[0] });
    } catch (err) { fail(res, err); }
});

// ---------- CREATE ----------
router.post('/', async (req, res) => {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ success: false, message: 'Name is required' });
    try {
        // Insert, then SELECT the new row to return full data
        const [r] = await db.query('INSERT INTO categories (name) VALUES (?)', [name.trim()]);
        const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [r.insertId]);
        res.status(201).json({ success: true, data: rows[0], message: 'Category created' });
    } catch (err) { fail(res, err); }
});

// ---------- UPDATE ----------
router.put('/:id', async (req, res) => {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ success: false, message: 'Name is required' });
    try {
        const [r] = await db.query('UPDATE categories SET name = ? WHERE id = ?', [name.trim(), req.params.id]);
        if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Not found' });
        const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        res.json({ success: true, data: rows[0], message: 'Category updated' });
    } catch (err) { fail(res, err); }
});

// ---------- DELETE ----------
router.delete('/:id', async (req, res) => {
    try {
        const [r] = await db.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
        if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, message: 'Category deleted' });
    } catch (err) { fail(res, err); }
});

module.exports = router;
