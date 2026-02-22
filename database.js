// ==========================================
// SMART BUDGET MANAGER - DATABASE
// ==========================================

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { v4: uuidv4 } = require('uuid');

class Database {
    constructor() {
        const dbPath = path.join(__dirname, 'budget_manager.db');
        this.db = new sqlite3.Database(dbPath, (err) => {
            if (err) {
                console.error('Error opening database:', err);
            } else {
                console.log('✓ Connected to SQLite database');
            }
        });

        // Enable foreign keys
        this.db.run('PRAGMA foreign_keys = ON');
    }

    // ========== INITIALIZATION ==========

    init() {
        this.createTables();
    }

    createTables() {
        // Users table
        this.db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `, (err) => {
            if (err) console.error('Error creating users table:', err);
            else console.log('✓ Users table ready');
        });

        // Budgets table
        this.db.run(`
            CREATE TABLE IF NOT EXISTS budgets (
                id TEXT PRIMARY KEY,
                userId TEXT NOT NULL,
                salary REAL NOT NULL,
                needsPercent REAL DEFAULT 50,
                wantsPercent REAL DEFAULT 30,
                savingsPercent REAL DEFAULT 20,
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (userId) REFERENCES users(id)
            )
        `, (err) => {
            if (err) console.error('Error creating budgets table:', err);
            else console.log('✓ Budgets table ready');
        });

        // Expenses table
        this.db.run(`
            CREATE TABLE IF NOT EXISTS expenses (
                id TEXT PRIMARY KEY,
                budgetId TEXT NOT NULL,
                description TEXT NOT NULL,
                amount REAL NOT NULL,
                category TEXT NOT NULL,
                date DATE NOT NULL,
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (budgetId) REFERENCES budgets(id) ON DELETE CASCADE
            )
        `, (err) => {
            if (err) console.error('Error creating expenses table:', err);
            else console.log('✓ Expenses table ready');
        });
    }

    // ========== USER METHODS ==========

    createUser(name, email) {
        return new Promise((resolve, reject) => {
            const id = uuidv4();
            const query = 'INSERT INTO users (id, name, email) VALUES (?, ?, ?)';
            
            this.db.run(query, [id, name, email], function(err) {
                if (err) reject(err);
                else resolve({ id, name, email, createdAt: new Date() });
            });
        });
    }

    getUser(id) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM users WHERE id = ?';
            
            this.db.get(query, [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    updateUser(id, name, email) {
        return new Promise((resolve, reject) => {
            const query = 'UPDATE users SET name = ?, email = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?';
            
            this.db.run(query, [name, email, id], function(err) {
                if (err) reject(err);
                else resolve({ id, name, email, updatedAt: new Date() });
            });
        });
    }

    // ========== BUDGET METHODS ==========

    createBudget(userId, salary, needsPercent, wantsPercent, savingsPercent) {
        return new Promise((resolve, reject) => {
            const id = uuidv4();
            const query = `
                INSERT INTO budgets (id, userId, salary, needsPercent, wantsPercent, savingsPercent)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
            
            this.db.run(
                query,
                [id, userId, salary, needsPercent, wantsPercent, savingsPercent],
                function(err) {
                    if (err) reject(err);
                    else {
                        const needsAmount = (salary * needsPercent) / 100;
                        const wantsAmount = (salary * wantsPercent) / 100;
                        const savingsAmount = (salary * savingsPercent) / 100;
                        
                        resolve({
                            id,
                            userId,
                            salary,
                            needsPercent,
                            wantsPercent,
                            savingsPercent,
                            needsAmount,
                            wantsAmount,
                            savingsAmount,
                            createdAt: new Date()
                        });
                    }
                }
            );
        });
    }

    getBudget(id) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM budgets WHERE id = ?';
            
            this.db.get(query, [id], (err, row) => {
                if (err) reject(err);
                else {
                    if (row) {
                        row.needsAmount = (row.salary * row.needsPercent) / 100;
                        row.wantsAmount = (row.salary * row.wantsPercent) / 100;
                        row.savingsAmount = (row.salary * row.savingsPercent) / 100;
                    }
                    resolve(row);
                }
            });
        });
    }

    getBudgetsByUser(userId) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM budgets WHERE userId = ? ORDER BY createdAt DESC';
            
            this.db.all(query, [userId], (err, rows) => {
                if (err) reject(err);
                else {
                    const budgets = rows.map(row => {
                        row.needsAmount = (row.salary * row.needsPercent) / 100;
                        row.wantsAmount = (row.salary * row.wantsPercent) / 100;
                        row.savingsAmount = (row.salary * row.savingsPercent) / 100;
                        return row;
                    });
                    resolve(budgets);
                }
            });
        });
    }

    updateBudget(id, salary, needsPercent, wantsPercent, savingsPercent) {
        return new Promise((resolve, reject) => {
            const query = `
                UPDATE budgets 
                SET salary = ?, needsPercent = ?, wantsPercent = ?, savingsPercent = ?, updatedAt = CURRENT_TIMESTAMP
                WHERE id = ?
            `;
            
            this.db.run(
                query,
                [salary || salary === 0 ? salary : undefined, needsPercent, wantsPercent, savingsPercent, id],
                function(err) {
                    if (err) reject(err);
                    else {
                        resolve({
                            id,
                            salary,
                            needsPercent,
                            wantsPercent,
                            savingsPercent,
                            updatedAt: new Date()
                        });
                    }
                }
            );
        });
    }

    // ========== EXPENSE METHODS ==========

    createExpense(budgetId, description, amount, category, date) {
        return new Promise((resolve, reject) => {
            const id = uuidv4();
            const query = `
                INSERT INTO expenses (id, budgetId, description, amount, category, date)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
            
            this.db.run(
                query,
                [id, budgetId, description, amount, category, date],
                function(err) {
                    if (err) reject(err);
                    else resolve({
                        id,
                        budgetId,
                        description,
                        amount,
                        category,
                        date,
                        createdAt: new Date()
                    });
                }
            );
        });
    }

    getExpense(id) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM expenses WHERE id = ?';
            
            this.db.get(query, [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    getExpensesByBudget(budgetId) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM expenses WHERE budgetId = ? ORDER BY date DESC, createdAt DESC';
            
            this.db.all(query, [budgetId], (err, rows) => {
                if (err) reject(err);
                else resolve(rows || []);
            });
        });
    }

    updateExpense(id, description, amount, category, date) {
        return new Promise((resolve, reject) => {
            const query = `
                UPDATE expenses 
                SET description = ?, amount = ?, category = ?, date = ?, updatedAt = CURRENT_TIMESTAMP
                WHERE id = ?
            `;
            
            this.db.run(
                query,
                [description, amount, category, date, id],
                function(err) {
                    if (err) reject(err);
                    else resolve({
                        id,
                        description,
                        amount,
                        category,
                        date,
                        updatedAt: new Date()
                    });
                }
            );
        });
    }

    deleteExpense(id) {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM expenses WHERE id = ?';
            
            this.db.run(query, [id], function(err) {
                if (err) reject(err);
                else resolve({ id });
            });
        });
    }

    // ========== ANALYTICS METHODS ==========

    getBudgetAnalytics(budgetId) {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT 
                    category,
                    COUNT(*) as count,
                    SUM(amount) as total,
                    AVG(amount) as average,
                    MIN(amount) as minimum,
                    MAX(amount) as maximum
                FROM expenses
                WHERE budgetId = ?
                GROUP BY category
            `;
            
            this.db.all(query, [budgetId], (err, rows) => {
                if (err) reject(err);
                else {
                    const analytics = {};
                    rows.forEach(row => {
                        analytics[row.category] = {
                            count: row.count,
                            total: row.total,
                            average: row.average,
                            minimum: row.minimum,
                            maximum: row.maximum
                        };
                    });
                    resolve(analytics);
                }
            });
        });
    }

    getBudgetSummary(budgetId) {
        return new Promise((resolve, reject) => {
            const queries = [
                this.getBudget(budgetId),
                this.getExpensesByBudget(budgetId),
                this.getBudgetAnalytics(budgetId)
            ];

            Promise.all(queries).then(([budget, expenses, analytics]) => {
                const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
                const remaining = {
                    needs: budget.needsAmount - (analytics.needs?.total || 0),
                    wants: budget.wantsAmount - (analytics.wants?.total || 0),
                    savings: budget.savingsAmount - (analytics.savings?.total || 0)
                };

                resolve({
                    budget,
                    expenses,
                    analytics,
                    totalSpent,
                    remaining,
                    spentPercentage: (totalSpent / budget.salary * 100).toFixed(2)
                });
            }).catch(reject);
        });
    }

    // ========== UTILITY METHODS ==========

    close() {
        return new Promise((resolve, reject) => {
            this.db.close((err) => {
                if (err) reject(err);
                else {
                    console.log('✓ Database connection closed');
                    resolve();
                }
            });
        });
    }
}

module.exports = Database;
