// ==========================================
// SMART BUDGET MANAGER - TEST DATA SCRIPT
// ==========================================
// Run this in browser console to populate test data

const testData = {
    salary: 5000,
    expenses: [
        { description: 'Rent', amount: 1500, category: 'needs', date: '2026-02-10' },
        { description: 'Utilities', amount: 200, category: 'needs', date: '2026-02-11' },
        { description: 'Groceries', amount: 300, category: 'needs', date: '2026-02-12' },
        { description: 'Car Insurance', amount: 150, category: 'needs', date: '2026-02-13' },
        { description: 'Movie Night', amount: 30, category: 'wants', date: '2026-02-14' },
        { description: 'Dinner Out', amount: 80, category: 'wants', date: '2026-02-15' },
        { description: 'Gaming Subscription', amount: 15, category: 'wants', date: '2026-02-16' },
        { description: 'Concert Tickets', amount: 120, category: 'wants', date: '2026-02-17' },
        { description: 'Emergency Fund', amount: 500, category: 'savings', date: '2026-02-18' },
        { description: 'Investment', amount: 400, category: 'savings', date: '2026-02-19' }
    ]
};

// Function to populate test data
function populateTestData() {
    console.log('📊 Populating test data...');
    
    // Set salary
    document.getElementById('salary').value = testData.salary;
    document.getElementById('salary').dispatchEvent(new Event('input', { bubbles: true }));
    calculateBudget();
    
    console.log('✓ Salary set to ₹' + testData.salary);
    
    // Add expenses
    testData.expenses.forEach((expense, index) => {
        setTimeout(() => {
            document.getElementById('expenseDesc').value = expense.description;
            document.getElementById('expenseAmount').value = expense.amount;
            document.getElementById('expenseCategory').value = expense.category;
            document.getElementById('expenseDate').value = expense.date;
            
            // Simulate form submission
            const form = document.getElementById('expenseForm');
            const event = new Event('submit', { bubbles: true, cancelable: true });
            form.dispatchEvent(event);
            addExpense(event);
            
            console.log(`✓ Added: ${expense.description} - ₹${expense.amount}`);
            
            if (index === testData.expenses.length - 1) {
                console.log('✅ All test data loaded!');
                console.log(`
╔════════════════════════════════════════╗
║       Test Data Loaded Successfully    ║
╠════════════════════════════════════════╣
║  Salary: ₹${testData.salary}
║  Expenses: ${testData.expenses.length}
║  Categories:
║    • Needs: 4 expenses
║    • Wants: 4 expenses
║    • Savings: 2 expenses
╚════════════════════════════════════════╝
                `);
            }
        }, 100 * (index + 1));
    });
}

// Run it!
console.log('🚀 Smart Budget Manager - Test Data Loader');
console.log('============================================');
console.log('');
console.log('Available commands:');
console.log('  populateTestData()  - Load sample budget data');
console.log('  clearTestData()     - Clear all data');
console.log('');
console.log('Type: populateTestData()');
console.log('');

// Function to clear data
function clearTestData() {
    if (confirm('Are you sure you want to clear all data?')) {
        clearAllData();
    }
}
