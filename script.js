// ==========================================
// SMART BUDGET MANAGER - FRONTEND APP
// ==========================================

// ========== STATE MANAGEMENT ==========

const appState = {
    currentPage: 'home',
    salary: 0,
    budgetPercentages: {
        needs: 50,
        wants: 30,
        savings: 20
    },
    expenses: [],
    user: {
        name: '',
        email: ''
    }
};

// ========== INITIALIZATION ==========

document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    initializeNavigation();
    setInitialDate();
    loadExpenses();
    updateReports();
});

// ========== NAVIGATION SYSTEM ==========

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigate(page);
        });
    });

    // Mobile menu toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

function navigate(page) {
    // Close mobile menu
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.remove('active');
    }

    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById(page);
    if (selectedPage) {
        selectedPage.classList.add('active');
        appState.currentPage = page;
    }

    // Update nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });

    // Handle page-specific logic
    if (page === 'expenses') {
        loadExpenses();
    } else if (page === 'reports') {
        updateReports();
    } else if (page === 'settings') {
        loadSettings();
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// ========== BUDGET CALCULATIONS ==========

function calculateBudget() {
    const salaryInput = document.getElementById('salary');
    const errorEl = document.getElementById('error');
    const salary = parseFloat(salaryInput.value);

    // Clear error
    errorEl.classList.remove('show');
    errorEl.textContent = '';

    // Validation
    if (!salaryInput.value) {
        clearBudgetDisplay();
        return;
    }

    if (isNaN(salary) || salary < 0) {
        errorEl.textContent = '❌ Please enter a valid positive number';
        errorEl.classList.add('show');
        clearBudgetDisplay();
        return;
    }

    if (salary === 0) {
        errorEl.textContent = '⚠️ Please enter a salary amount greater than 0';
        errorEl.classList.add('show');
        clearBudgetDisplay();
        return;
    }

    // Calculate and display
    appState.salary = salary;
    saveToLocalStorage();
    displayBudget(salary);
}

function displayBudget(salary) {
    const { needs, wants, savings } = appState.budgetPercentages;

    const needsAmount = (salary * needs) / 100;
    const wantsAmount = (salary * wants) / 100;
    const savingsAmount = (salary * savings) / 100;

    // Update amounts
    document.getElementById('needs-amount').textContent = formatCurrency(needsAmount);
    document.getElementById('wants-amount').textContent = formatCurrency(wantsAmount);
    document.getElementById('savings-amount').textContent = formatCurrency(savingsAmount);
    document.getElementById('total-amount').textContent = formatCurrency(salary);

    // Update progress bars
    document.getElementById('needs-bar').style.width = needs + '%';
    document.getElementById('wants-bar').style.width = wants + '%';
    document.getElementById('savings-bar').style.width = savings + '%';
}

function clearBudgetDisplay() {
    document.getElementById('needs-amount').textContent = '₹0.00';
    document.getElementById('wants-amount').textContent = '₹0.00';
    document.getElementById('savings-amount').textContent = '₹0.00';
    document.getElementById('total-amount').textContent = '₹0.00';

    document.getElementById('needs-bar').style.width = '0%';
    document.getElementById('wants-bar').style.width = '0%';
    document.getElementById('savings-bar').style.width = '0%';
}

// ========== EXPENSE MANAGEMENT ==========

function addExpense(e) {
    e.preventDefault();

    const desc = document.getElementById('expenseDesc').value.trim();
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    const category = document.getElementById('expenseCategory').value;
    const date = document.getElementById('expenseDate').value;

    // Validation
    if (!desc || !amount || !category || !date) {
        alert('Please fill in all fields');
        return;
    }

    if (amount <= 0) {
        alert('Amount must be greater than 0');
        return;
    }

    // Create expense object
    const expense = {
        id: Date.now(),
        description: desc,
        amount: amount,
        category: category,
        date: date,
        createdAt: new Date().toISOString()
    };

    // Add to state
    appState.expenses.push(expense);
    saveToLocalStorage();

    // Clear form
    document.getElementById('expenseForm').reset();

    // Reload display
    loadExpenses();
    updateReports();
}

function deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
        appState.expenses = appState.expenses.filter(exp => exp.id !== id);
        saveToLocalStorage();
        loadExpenses();
        updateReports();
    }
}

function loadExpenses() {
    const expensesList = document.getElementById('expensesList');

    if (appState.expenses.length === 0) {
        expensesList.innerHTML = '<p class="empty-state">No expenses yet. Start tracking your spending!</p>';
        return;
    }

    // Sort by date (newest first)
    const sorted = [...appState.expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

    expensesList.innerHTML = sorted.map(exp => `
        <div class="expense-item">
            <div class="expense-info">
                <div class="expense-description">${exp.description}</div>
                <div class="expense-meta">
                    <span class="expense-category ${exp.category}">${capitalizeFirst(exp.category)}</span>
                    <span>${formatDate(exp.date)}</span>
                </div>
            </div>
            <div class="expense-amount">${formatCurrency(exp.amount)}</div>
            <button class="expense-delete" onclick="deleteExpense(${exp.id})">Delete</button>
        </div>
    `).join('');
}

function setInitialDate() {
    const dateInput = document.getElementById('expenseDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }
}

// ========== REPORTS & ANALYTICS ==========

function updateReports() {
    const totalSpent = appState.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const needsSpent = appState.expenses
        .filter(exp => exp.category === 'needs')
        .reduce((sum, exp) => sum + exp.amount, 0);
    const wantsSpent = appState.expenses
        .filter(exp => exp.category === 'wants')
        .reduce((sum, exp) => sum + exp.amount, 0);
    const savingsSpent = appState.expenses
        .filter(exp => exp.category === 'savings')
        .reduce((sum, exp) => sum + exp.amount, 0);

    // Update stats
    document.getElementById('totalSpent').textContent = formatCurrency(totalSpent);
    document.getElementById('needsSpent').textContent = formatCurrency(needsSpent);
    document.getElementById('wantsSpent').textContent = formatCurrency(wantsSpent);
    document.getElementById('savingsSpent').textContent = formatCurrency(savingsSpent);

    // Update chart
    updateChart();
}

function updateChart() {
    const chartContainer = document.getElementById('chartContainer');
    const categoryTotals = {
        needs: appState.expenses.filter(e => e.category === 'needs').reduce((sum, e) => sum + e.amount, 0),
        wants: appState.expenses.filter(e => e.category === 'wants').reduce((sum, e) => sum + e.amount, 0),
        savings: appState.expenses.filter(e => e.category === 'savings').reduce((sum, e) => sum + e.amount, 0)
    };

    const total = categoryTotals.needs + categoryTotals.wants + categoryTotals.savings;

    if (total === 0) {
        chartContainer.innerHTML = '<p>📊 Chart will appear here</p><p style="font-size: 0.9rem; color: #666;">Track expenses to see your spending distribution</p>';
        return;
    }

    const needsPercent = (categoryTotals.needs / total * 100).toFixed(1);
    const wantsPercent = (categoryTotals.wants / total * 100).toFixed(1);
    const savingsPercent = (categoryTotals.savings / total * 100).toFixed(1);

    chartContainer.innerHTML = `
        <div style="text-align: center; padding: 20px 0;">
            <h3 style="color: var(--text-primary); margin-bottom: 20px;">Spending Distribution</h3>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 150px;">
                    <div style="width: 100px; height: 100px; margin: 0 auto; background: conic-gradient(var(--needs-color) 0deg ${needsPercent * 3.6}deg, var(--wants-color) ${needsPercent * 3.6}deg ${(needsPercent + wantsPercent) * 3.6}deg, var(--savings-color) ${(needsPercent + wantsPercent) * 3.6}deg); border-radius: 50%; box-shadow: inset 0 0 0 12px var(--bg-lighter);"></div>
                </div>
                <div style="display: flex; flex-direction: column; justify-content: center; gap: 12px; text-align: left;">
                    <div><span style="display: inline-block; width: 12px; height: 12px; background: var(--needs-color); border-radius: 2px; margin-right: 8px;"></span>Needs: ${needsPercent}% (${formatCurrency(categoryTotals.needs)})</div>
                    <div><span style="display: inline-block; width: 12px; height: 12px; background: var(--wants-color); border-radius: 2px; margin-right: 8px;"></span>Wants: ${wantsPercent}% (${formatCurrency(categoryTotals.wants)})</div>
                    <div><span style="display: inline-block; width: 12px; height: 12px; background: var(--savings-color); border-radius: 2px; margin-right: 8px;"></span>Savings: ${savingsPercent}% (${formatCurrency(categoryTotals.savings)})</div>
                </div>
            </div>
        </div>
    `;
}

// ========== SETTINGS ==========

function loadSettings() {
    document.getElementById('userEmail').value = appState.user.email || '';
    document.getElementById('userName').value = appState.user.name || '';
    document.getElementById('needsPercent').value = appState.budgetPercentages.needs;
    document.getElementById('wantsPercent').value = appState.budgetPercentages.wants;
    document.getElementById('savingsPercent').value = appState.budgetPercentages.savings;
}

function saveSettings() {
    appState.user.email = document.getElementById('userEmail').value;
    appState.user.name = document.getElementById('userName').value;
    saveToLocalStorage();
    alert('✓ Settings saved successfully!');
}

function saveBudgetSettings() {
    const needs = parseInt(document.getElementById('needsPercent').value);
    const wants = parseInt(document.getElementById('wantsPercent').value);
    const savings = parseInt(document.getElementById('savingsPercent').value);

    if (needs + wants + savings !== 100) {
        alert('⚠️ Budget percentages must add up to 100%');
        return;
    }

    appState.budgetPercentages = { needs, wants, savings };
    saveToLocalStorage();
    
    // Recalculate if salary is set
    if (appState.salary > 0) {
        displayBudget(appState.salary);
    }

    alert('✓ Budget settings updated successfully!');
}

function exportData() {
    const data = {
        user: appState.user,
        salary: appState.salary,
        budgetPercentages: appState.budgetPercentages,
        expenses: appState.expenses,
        exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `budget-data-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert('✓ Data exported successfully!');
}

function clearAllData() {
    if (confirm('⚠️ Are you sure? This will permanently delete all your data.')) {
        if (confirm('This action cannot be undone. Are you really sure?')) {
            appState.salary = 0;
            appState.expenses = [];
            appState.user = { name: '', email: '' };
            appState.budgetPercentages = { needs: 50, wants: 30, savings: 20 };
            localStorage.removeItem('smartBudgetData');
            location.reload();
        }
    }
}

// ========== LOCAL STORAGE ==========

function saveToLocalStorage() {
    localStorage.setItem('smartBudgetData', JSON.stringify(appState));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('smartBudgetData');
    if (saved) {
        Object.assign(appState, JSON.parse(saved));
    }

    // If there's a saved salary, display it
    if (appState.salary > 0) {
        document.getElementById('salary').value = appState.salary;
        displayBudget(appState.salary);
    }
}

// ========== UTILITY FUNCTIONS ==========

function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(value);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
