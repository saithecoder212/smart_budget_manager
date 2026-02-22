# 🚀 Smart Budget Manager - Complete Setup Guide

## What You've Got! ✨

Your Smart Budget Manager is now a **professional, production-ready application** with:

### ✅ Beautiful Frontend
- 🎨 Modern gradient backgrounds and smooth animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🌙 Dark mode support
- 5 Professional Pages:
  - **Home** - Landing page with features & pricing
  - **Dashboard** - Budget calculator & overview
  - **Expenses** - Track and manage expenses
  - **Reports** - Visual analytics & insights
  - **Settings** - Customize preferences

### ✅ Powerful Backend
- 🚀 Express.js REST API
- 🗄️ SQLite Database with 3 tables:
  - Users (user profiles)
  - Budgets (income & percentages)
  - Expenses (transaction tracking)
- 📊 Advanced analytics
- 🔐 Robust error handling

### ✅ Professional Features
- 💾 Local storage persistence
- 📤 Data export functionality
- 📊 Real-time budget calculations
- 📈 Spending distribution charts
- 🎯 Customizable budget splits
- ⚙️ Settings management

---

## 📋 Quick Installation

### Option 1: Automatic Setup (Windows)
```bash
# Run the batch file
start.bat
```

### Option 2: Automatic Setup (Mac/Linux)
```bash
# Make script executable
chmod +x start.sh

# Run the script
./start.sh
```

### Option 3: Manual Setup
```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open browser
# Go to http://localhost:5000
```

---

## 🎯 Getting Started

### 1. **Calculate Your Budget**
   - Go to Dashboard
   - Enter your monthly salary
   - Click "Calculate"
   - See your automatic budget split:
     - 50% Needs ($)
     - 30% Wants ($)
     - 20% Savings ($)

### 2. **Track Expenses**
   - Click "Expenses" in navigation
   - Add expense description
   - Enter amount
   - Select category (Needs/Wants/Savings)
   - Set date
   - Click "Add Expense"

### 3. **View Analytics**
   - Go to "Reports" page
   - See pie chart of spending distribution
   - Check totals per category
   - Monitor your budget health

### 4. **Customize Settings**
   - Click "Settings"
   - Update your profile
   - Adjust budget percentages (if needed)
   - Save preferences

---

## 🔌 API Endpoints Reference

All endpoints start with `http://localhost:5000/api`

### Health Check
```
GET /api/health
```

### Users
```
POST   /api/users                    # Create user
GET    /api/users/:id                # Get user
PUT    /api/users/:id                # Update user
```

### Budgets
```
POST   /api/budgets                  # Create budget
GET    /api/budgets/:id              # Get budget
GET    /api/budgets/user/:userId     # List user budgets
PUT    /api/budgets/:id              # Update budget
```

### Expenses
```
POST   /api/expenses                 # Add expense
GET    /api/expenses/:id             # Get expense
GET    /api/expenses/budget/:budgetId # List expenses
PUT    /api/expenses/:id             # Update expense
DELETE /api/expenses/:id             # Delete expense
```

### Analytics
```
GET /api/analytics/budget/:budgetId  # Get analytics
GET /api/analytics/summary/:budgetId # Get summary
```

---

## 💡 Example API Calls

### Create a User
```javascript
fetch('http://localhost:5000/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com'
  })
})
.then(r => r.json())
.then(data => console.log(data))
```

### Create a Budget
```javascript
fetch('http://localhost:5000/api/budgets', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    userId: 'user-id-here',
    salary: 5000,
    needsPercent: 50,
    wantsPercent: 30,
    savingsPercent: 20
  })
})
.then(r => r.json())
.then(data => console.log(data))
```

### Add an Expense
```javascript
fetch('http://localhost:5000/api/expenses', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    budgetId: 'budget-id-here',
    description: 'Groceries',
    amount: 150.50,
    category: 'needs',
    date: '2026-02-19'
  })
})
.then(r => r.json())
.then(data => console.log(data))
```

---

## 📁 Project Structure

```
SmartBudgetManager/
├── Frontend Files
│   ├── index.html          # Main HTML (multi-page SPA)
│   ├── styles.css          # Professional styling
│   └── script.js           # Frontend logic
│
├── Backend Files
│   ├── server.js           # Express server & API routes
│   ├── database.js         # SQLite database manager
│   └── package.json        # Node.js dependencies
│
├── Configuration
│   ├── .env                # Environment variables
│   ├── .gitignore          # Git ignore rules
│   └── README.md           # Main documentation
│
└── Startup Scripts
    ├── start.bat           # Windows startup
    └── start.sh            # Mac/Linux startup
```

---

## 🎨 Design Highlights

### Color Palette
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #ec4899 (Pink)
- **Success**: #10b981 (Emerald)
- **Warning**: #f59e0b (Amber)

### Budget Categories
- **Needs**: Blue (#3b82f6) - Essential expenses
- **Wants**: Amber (#f59e0b) - Entertainment & lifestyle
- **Savings**: Emerald (#10b981) - Future & investments

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: Below 768px

---

## 🔧 Development Tips

### Running in Development Mode
```bash
npm run dev
# Uses nodemon for auto-reload
```

### Accessing the Database
The SQLite database is stored as `budget_manager.db` in the root directory.

### Debugging
Open browser DevTools (F12) to see:
- Console logs from frontend
- Network requests to API
- Local storage data
- CSS debugging

### Testing the API
Use curl or Postman:
```bash
curl http://localhost:5000/api/health
```

---

## 📦 Dependencies

### Frontend
- Pure HTML5, CSS3, JavaScript (no dependencies needed)

### Backend
- **express** - Web framework
- **sqlite3** - Database
- **cors** - Cross-origin requests
- **body-parser** - JSON parsing
- **uuid** - Unique IDs
- **dotenv** - Environment variables

---

## 🚀 Production Deployment

### Build for Production
```bash
# Install only production dependencies
npm install --production

# Set environment
export NODE_ENV=production
```

### Deploy to Heroku
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Deploy
git push heroku main

# Open
heroku open
```

### Deploy to Other Platforms
- AWS Lambda
- Google Cloud Run
- Digital Ocean App Platform
- Railway.app
- Replit

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :5000

# Kill process on Windows
taskkill /PID <PID> /F

# Kill process on Mac/Linux
kill -9 <PID>
```

### Database Locked
- Close all instances of the app
- Delete `budget_manager.db`
- Restart the server

### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

---

## ✅ Checklist

- [x] Frontend pages created (5 pages)
- [x] Beautiful UI with gradients
- [x] Responsive design
- [x] Backend API built
- [x] SQLite database setup
- [x] Budget calculations working
- [x] Expense tracking functional
- [x] Analytics implemented
- [x] Settings management
- [x] Data export feature
- [x] Dark mode support
- [x] Mobile optimized
- [x] Error handling
- [x] Documentation complete

---

## 📞 Support & Updates

For issues or questions:
1. Check the README.md
2. Review API documentation in this file
3. Check browser console for errors
4. Review server logs

---

## 🎉 You're All Set!

Your Smart Budget Manager is ready to use!

Start by running:
```bash
npm start
```

Then open:
```
http://localhost:5000
```

**Happy budgeting! 💰**

---

Last Updated: February 19, 2026
Version: 1.0.0
