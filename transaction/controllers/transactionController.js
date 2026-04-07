const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// GET all transactions
const getAllTransactions = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM transactions');
        res.json(result.rows);
    } catch (err) {
        console.error('DB Error:', err.message);
        res.status(500).send(err.message);
    }
};

// CREATE a new transaction
const createTransaction = async (req, res) => {
    const { item, amount } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO transactions (item, amount) VALUES ($1, $2) RETURNING *',
            [item, amount]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('DB Error:', err.message);
        res.status(500).send(err.message);
    }
};

module.exports = {
    getAllTransactions,
    createTransaction,
};