const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    const query = 'SELECT * FROM categories ORDER BY id DESC';
    db.query(query, (err, results) => {
        if (err) throw err;
        res.render('categories/index', { categories: results });
    });
});

router.get('/create', (req, res) => {
    res.render('categories/create', { category: null, error: null });
});

router.post('/create', (req, res) => {
    const { name, description } = req.body;
    if (!name) {
        return res.render('categories/create', { category: null, error: 'Name is required' });
    }
    const query = 'INSERT INTO categories (name, description) VALUES (?, ?)';
    db.query(query, [name, description], (err) => {
        if (err) throw err;
        res.redirect('/categories');
    });
});

router.get('/edit/:id', (req, res) => {
    const query = 'SELECT * FROM categories WHERE id = ?';
    db.query(query, [req.params.id], (err, results) => {
        if (err) throw err;
        res.render('categories/edit', { category: results[0], error: null });
    });
});

router.post('/edit/:id', (req, res) => {
    const { name, description } = req.body;
    const query = 'UPDATE categories SET name = ?, description = ? WHERE id = ?';
    db.query(query, [name, description, req.params.id], (err) => {
        if (err) throw err;
        res.redirect('/categories');
    });
});

router.get('/delete/:id', (req, res) => {
    const query = 'DELETE FROM categories WHERE id = ?';
    db.query(query, [req.params.id], (err) => {
        if (err) throw err;
        res.redirect('/categories');
    });
});

module.exports = router;