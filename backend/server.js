
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // ❌ VULNERABLE: Allows all origins
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`, req.query, req.body);
    next();
});





app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;


        const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;

        console.log('🔓 Executing vulnerable login query:', query);

        const result = await pool.query(query);

        if (result.rows.length > 0) {
            const user = result.rows[0];
            res.json({
                success: true,
                message: 'Login successful',
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role
                }
            });
        } else {
            res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});




app.get('/api/users', async (req, res) => {
    try {
        const { search } = req.query;


        const query = `SELECT id, email, role FROM users WHERE email LIKE '%${search}%' OR role LIKE '%${search}%'`;

        console.log('🔍 Executing vulnerable search query:', query);

        const result = await pool.query(query);

        res.json({
            success: true,
            users: result.rows
        });
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});


app.get('/api/products', async (req, res) => {
    try {
        const { min, max } = req.query;


        const query = `SELECT * FROM products WHERE price >= ${min || 0} AND price <= ${max || 99999}`;

        console.log('💰 Executing vulnerable price filter query:', query);

        const result = await pool.query(query);

        res.json({
            success: true,
            products: result.rows
        });
    } catch (error) {
        console.error('Products error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});



app.delete('/api/users/:id', async (req, res) => {
    try {
        const { id } = req.params;


        const query = `DELETE FROM users WHERE id = ${id}`;

        console.log('🗑️  Executing vulnerable delete query:', query);

        const result = await pool.query(query);

        res.json({
            success: true,
            message: `Deleted ${result.rowCount} user(s)`,
            rowsAffected: result.rowCount
        });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});


app.get('/api/orders', async (req, res) => {
    try {
        const { sort } = req.query;


        const query = `SELECT orders.id, orders.user_id, orders.total, orders.created_at, users.email 
                   FROM orders 
                   JOIN users ON orders.user_id = users.id 
                   ORDER BY ${sort || 'orders.id'}`;

        console.log('📦 Executing vulnerable order query:', query);

        const result = await pool.query(query);

        res.json({
            success: true,
            orders: result.rows
        });
    } catch (error) {
        console.error('Orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});


app.get('/api/health', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({
            success: true,
            message: 'Server is running',
            database: 'Connected',
            timestamp: result.rows[0].now
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Database connection failed',
            error: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log('');
    console.log('⚠️⚠️⚠️  WARNING: VULNERABLE APPLICATION RUNNING  ⚠️⚠️⚠️');
    console.log('');
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log('📚 This is an EDUCATIONAL security lab');
    console.log('🔓 Contains intentional SQL injection vulnerabilities');
    console.log('⛔ DO NOT expose to the internet');
    console.log('');
});

export default app;

