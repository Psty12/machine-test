const express = require('express');
const router = express.Router();
const db = require('../database');

const PAGE_SIZE = 10;

router.get('/', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const offset = (page - 1) * PAGE_SIZE;

    const countQuery = 'SELECT COUNT(*) as total FROM products';
    const dataQuery = `
        SELECT p.id as product_id, p.name as product_name, p.price, 
               p.category_id, c.name as category_name
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        ORDER BY p.id DESC
        LIMIT ? OFFSET ?
    `;

    db.query(countQuery, (err, countResult) => {
        if (err) throw err;
        const totalRecords = countResult[0].total;
        const totalPages = Math.ceil(totalRecords / PAGE_SIZE);

        db.query(dataQuery, [PAGE_SIZE, offset], (err, products) => {
            if (err) throw err;
            const catQuery = 'SELECT * FROM categories ORDER BY name';
            db.query(catQuery, (err, categories) => {
                if (err) throw err;
                res.render('products/index', {
                    products, categories, currentPage: page, totalPages, totalRecords
                });
            });
        });
    });
});

router.get('/create', (req, res) => {
    db.query('SELECT * FROM categories ORDER BY name', (err, categories) => {
        res.render('products/create', { product: null, categories, error: null });
    });
});

router.post('/create', (req, res) => {
    const { name, price, category_id } = req.body;
    if (!name || !price || !category_id) {
        return db.query('SELECT * FROM categories', (err, categories) => {
            res.render('products/create', { product: null, categories, error: 'All fields required' });
        });
    }
    const query = 'INSERT INTO products (name, price, category_id) VALUES (?, ?, ?)';
    db.query(query, [name, price, category_id], (err) => {
        if (err) throw err;
        res.redirect('/products');
    });
});

router.get('/edit/:id', (req, res) => {
    db.query('SELECT * FROM products WHERE id = ?', [req.params.id], (err, products) => {
        db.query('SELECT * FROM categories', (err, categories) => {
            res.render('products/edit', { product: products[0], categories, error: null });
        });
    });
});

router.post('/edit/:id', (req, res) => {
    const { name, price, category_id } = req.body;
    const query = 'UPDATE products SET name = ?, price = ?, category_id = ? WHERE id = ?';
    db.query(query, [name, price, category_id, req.params.id], (err) => {
        if (err) throw err;
        res.redirect('/products');
    });
});

router.get('/delete/:id', (req, res) => {
    db.query('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
        res.redirect('/products');
    });
});

module.exports = router;