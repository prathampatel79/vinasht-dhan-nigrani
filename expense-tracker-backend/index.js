const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Expense Tracker API');
});

app.post('/expenses', (req, res) => {
    const { name, amount, category } = req.body;

    if (
        typeof name !== 'string' ||
        name.trim() === '' ||
        amount === undefined ||
        amount === null ||
        amount === '' ||
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0 ||
        typeof category !== 'string' ||
        category.trim() === ''
    ) {
        return res.status(400).json({
            message: 'Invalid expense data'
        });
    }

    const expense = {
        name: name.trim(),
        amount: Number(amount),
        category: category.trim()
    };

    res.status(201).json({
        message: 'Expense received successfully',
        data: expense
    });
});

app.post('/expenses', (req, res) => {
    const expense = req.body;

    console.log(expense);

    res.status(201).json({
        message: 'Expense received successfully',
        data: expense
    });
});

app.listen(3000, () => {
    console.log('Express server running on port 3000');
});