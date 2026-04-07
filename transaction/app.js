const express = require('express');
const dotenv = require('dotenv');
const transactionsRouter = require('./routes/transactions');

dotenv.config();
const app = express();

app.use(express.json());

// Root test route
app.get('/', (req, res) => {
    res.send('Server is working!');
});

// Transactions routes
app.use('/transactions', transactionsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});