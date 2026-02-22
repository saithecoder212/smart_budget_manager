// ==========================================
// SMART BUDGET MANAGER - BACKEND SERVER
// ==========================================

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Database
const Database = require('./database');
const db = new Database();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Initialize Database
db.init();

// ========== HEALTH CHECK ==========

app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Smart Budget Manager API is running', timestamp: new Date() });
});

// ========== USER ENDPOINTS ==========

app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    try {
        const user = db.createUser(name, email);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/users/:id', (req, res) => {
    try {
        const user = db.getUser(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/users/:id', (req, res) => {
    const { name, email } = req.body;
    
    try {
        const user = db.updateUser(req.params.id, name, email);
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ========== BUDGET ENDPOINTS ==========

app.post('/api/budgets', (req, res) => {
    const { userId, salary, needsPercent, wantsPercent, savingsPercent } = req.body;
    
    if (!userId || !salary) {
        return res.status(400).json({ error: 'User ID and salary are required' });
    }

    try {
        const budget = db.createBudget(
            userId, 
            salary, 
            needsPercent || 50, 
            wantsPercent || 30, 
            savingsPercent || 20
        );
        res.status(201).json(budget);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/budgets/user/:userId', (req, res) => {
    try {
        const budgets = db.getBudgetsByUser(req.params.userId);
        res.json(budgets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/budgets/:id', (req, res) => {
    try {
        const budget = db.getBudget(req.params.id);
        if (!budget) {
            return res.status(404).json({ error: 'Budget not found' });
        }
        res.json(budget);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/budgets/:id', (req, res) => {
    const { salary, needsPercent, wantsPercent, savingsPercent } = req.body;
    
    try {
        const budget = db.updateBudget(
            req.params.id, 
            salary, 
            needsPercent, 
            wantsPercent, 
            savingsPercent
        );
        res.json(budget);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ========== EXPENSE ENDPOINTS ==========

app.post('/api/expenses', (req, res) => {
    const { budgetId, description, amount, category, date } = req.body;
    
    if (!budgetId || !description || !amount || !category || !date) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    if (amount <= 0) {
        return res.status(400).json({ error: 'Amount must be greater than 0' });
    }

    try {
        const expense = db.createExpense(budgetId, description, amount, category, date);
        res.status(201).json(expense);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/expenses/budget/:budgetId', (req, res) => {
    try {
        const expenses = db.getExpensesByBudget(req.params.budgetId);
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/expenses/:id', (req, res) => {
    try {
        const expense = db.getExpense(req.params.id);
        if (!expense) {
            return res.status(404).json({ error: 'Expense not found' });
        }
        res.json(expense);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/expenses/:id', (req, res) => {
    const { description, amount, category, date } = req.body;
    
    try {
        const expense = db.updateExpense(req.params.id, description, amount, category, date);
        res.json(expense);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/expenses/:id', (req, res) => {
    try {
        db.deleteExpense(req.params.id);
        res.json({ message: 'Expense deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ========== ANALYTICS ENDPOINTS ==========

app.get('/api/analytics/budget/:budgetId', (req, res) => {
    try {
        const analytics = db.getBudgetAnalytics(req.params.budgetId);
        res.json(analytics);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/analytics/summary/:budgetId', (req, res) => {
    try {
        const summary = db.getBudgetSummary(req.params.budgetId);
        res.json(summary);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ========== ERROR HANDLING ==========

app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// ========== SERVER START ==========

const os = require('os');

function getLocalAddresses() {
    const nets = os.networkInterfaces();
    const results = [];
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
            if (net.family === 'IPv4' && !net.internal) {
                results.push(net.address);
            }
        }
    }
    return results;
}

// Bind to all interfaces so the server is reachable from other devices if needed
app.listen(PORT, '0.0.0.0', () => {
    const addrs = getLocalAddresses();
    console.log(`\n╔════════════════════════════════════════╗`);
    console.log(`║  Smart Budget Manager - Backend Server║`);
    console.log(`╠════════════════════════════════════════╣`);
    console.log(`║  Server running on http://localhost:${PORT}`);
    addrs.forEach(a => console.log(`║  Local network: http://${a}:${PORT}`));
    console.log(`║  Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`║  API: http://localhost:${PORT}/api`);
    console.log(`║  Health: http://localhost:${PORT}/api/health`);
    console.log(`╚════════════════════════════════════════╝\n`);
});

module.exports = app;
