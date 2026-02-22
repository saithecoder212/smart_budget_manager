# 📖 Smart Budget Manager - Documentation Index

## Welcome! 👋

You now have a **professional, production-ready** Smart Budget Manager application!

---

## 📚 Documentation Files

### 🚀 **Start Here**
- **[README.md](README.md)** - Project overview, features, and installation
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Step-by-step setup and usage guide
- **[FEATURES.md](FEATURES.md)** - Complete feature list and architecture

### 📖 **This File**
- **[INDEX.md](INDEX.md)** - Documentation navigation (you are here)

---

## ⚡ Quick Start (60 seconds)

### Windows Users
```bash
start.bat
```

### Mac/Linux Users
```bash
chmod +x start.sh
./start.sh
```

### Manual Start
```bash
npm install
npm start
```

Then visit: **http://localhost:5000**

---

## 📋 What You Have

### Frontend (index.html, styles.css, script.js)
- ✅ **5 Professional Pages**: Home, Dashboard, Expenses, Reports, Settings
- ✅ **Beautiful Design**: Gradients, animations, smooth transitions
- ✅ **Fully Responsive**: Mobile, tablet, desktop optimized
- ✅ **Dark Mode**: Automatic system preference detection
- ✅ **Data Persistence**: Local storage + backend database

### Backend (server.js, database.js)
- ✅ **Express.js REST API**: 14 endpoints
- ✅ **SQLite Database**: 3 tables (Users, Budgets, Expenses)
- ✅ **Analytics**: Real-time calculations and insights
- ✅ **Error Handling**: Comprehensive error management
- ✅ **CORS Enabled**: Ready for frontend integration

---

## 🎯 Using the Application

### Step 1: Enter Your Salary
1. Go to **Dashboard**
2. Enter monthly salary
3. Click **Calculate**
4. See budget split instantly

### Step 2: Track Expenses
1. Go to **Expenses**
2. Add expense details
3. Select category (Needs/Wants/Savings)
4. Click **Add Expense**

### Step 3: View Analytics
1. Go to **Reports**
2. See pie chart of spending
3. View statistics by category
4. Monitor budget health

### Step 4: Customize Settings
1. Go to **Settings**
2. Update profile
3. Adjust budget percentages
4. Save preferences

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Health Check
```
GET /api/health
```

### User Endpoints
```
POST   /api/users              # Create user
GET    /api/users/:id          # Get user
PUT    /api/users/:id          # Update user
```

### Budget Endpoints
```
POST   /api/budgets            # Create budget
GET    /api/budgets/:id        # Get budget
GET    /api/budgets/user/:id   # List budgets
PUT    /api/budgets/:id        # Update budget
```

### Expense Endpoints
```
POST   /api/expenses           # Add expense
GET    /api/expenses/:id       # Get expense
GET    /api/expenses/budget/:id # List expenses
PUT    /api/expenses/:id       # Update expense
DELETE /api/expenses/:id       # Delete expense
```

### Analytics Endpoints
```
GET /api/analytics/budget/:id  # Get analytics
GET /api/analytics/summary/:id # Get summary
```

---

## 📁 File Guide

| File | Purpose | Type |
|------|---------|------|
| `index.html` | Main application page | Frontend |
| `styles.css` | Professional styling | Frontend |
| `script.js` | Application logic | Frontend |
| `server.js` | Express server | Backend |
| `database.js` | SQLite database | Backend |
| `package.json` | Dependencies | Config |
| `.env` | Environment variables | Config |
| `.gitignore` | Git configuration | Config |
| `start.bat` | Windows startup | Script |
| `start.sh` | Mac/Linux startup | Script |
| `test-data.js` | Sample data loader | Testing |
| `README.md` | Main documentation | Doc |
| `SETUP_GUIDE.md` | Setup instructions | Doc |
| `FEATURES.md` | Feature list | Doc |
| `INDEX.md` | This file | Doc |

---

## 🎨 Design Information

### Color Palette
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #ec4899 (Pink)
- **Success**: #10b981 (Emerald)
- **Warning**: #f59e0b (Amber)
- **Danger**: #ef4444 (Red)

### Category Colors
- **Needs**: #3b82f6 (Blue)
- **Wants**: #f59e0b (Amber)
- **Savings**: #10b981 (Emerald)

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

---

## 🧪 Testing

### Load Sample Data
```javascript
// In browser console:
populateTestData()
```

Sample data includes:
- 1 user
- 1 budget ($5000)
- 10 expenses across 3 categories

### API Testing
```bash
# Health check
curl http://localhost:5000/api/health

# List all users (after creating one)
curl http://localhost:5000/api/users/user-id
```

---

## 🔧 Configuration

### Environment Variables (.env)
```
PORT=5000
NODE_ENV=development
DATABASE_PATH=./budget_manager.db
CORS_ORIGIN=http://localhost:3000
API_VERSION=v1
API_BASE_URL=http://localhost:5000/api
```

### Modify Configuration
Edit `.env` file to change:
- Server port
- Database location
- Environment type
- CORS settings

---

## 📊 Database Schema

### Users Table
```sql
- id (TEXT, PRIMARY KEY)
- name (TEXT, NOT NULL)
- email (TEXT, UNIQUE, NOT NULL)
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

### Budgets Table
```sql
- id (TEXT, PRIMARY KEY)
- userId (TEXT, FOREIGN KEY)
- salary (REAL, NOT NULL)
- needsPercent (REAL, DEFAULT 50)
- wantsPercent (REAL, DEFAULT 30)
- savingsPercent (REAL, DEFAULT 20)
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

### Expenses Table
```sql
- id (TEXT, PRIMARY KEY)
- budgetId (TEXT, FOREIGN KEY)
- description (TEXT, NOT NULL)
- amount (REAL, NOT NULL)
- category (TEXT, NOT NULL)
- date (DATE, NOT NULL)
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

---

## 🚀 Deployment

### Heroku
```bash
heroku create your-app-name
git push heroku main
heroku open
```

### Docker (Optional)
Create `Dockerfile` for containerization

### Environment Setup for Production
1. Set `NODE_ENV=production`
2. Use secure database path
3. Enable HTTPS
4. Set proper CORS origins

---

## ❓ FAQ

### Q: How do I change the default budget percentages?
**A:** Go to Settings → Budget Settings, adjust percentages, and save.

### Q: Can I export my data?
**A:** Yes! Go to Settings → Data Management → Export Data.

### Q: How do I clear all data?
**A:** Go to Settings → Data Management → Clear All Data (requires confirmation).

### Q: Can I use this without the backend?
**A:** Yes! The frontend works standalone with local storage. Open `index.html` directly.

### Q: How do I change the server port?
**A:** Edit `.env` file and change `PORT=5000` to desired port.

### Q: Can I integrate with other services?
**A:** Yes! The REST API can integrate with any frontend framework or service.

---

## 🐛 Troubleshooting

### Server Won't Start
```bash
# Check if port is in use
# Kill process or change PORT in .env
npm start
```

### Database Issues
```bash
# Delete database file and restart
rm budget_manager.db
npm start
```

### npm install Fails
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

### Port Already in Use
```bash
# Find and kill process using port 5000
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

---

## 📞 Getting Help

1. **Check Documentation**
   - README.md - General info
   - SETUP_GUIDE.md - Installation & usage
   - FEATURES.md - Architecture & features

2. **Check Browser Console**
   - Press F12 to open DevTools
   - Look for error messages
   - Check network tab for API issues

3. **Check Server Logs**
   - Look at terminal where `npm start` is running
   - Check for error messages

---

## 🎯 Next Steps

### Immediate Actions
1. ✅ Install dependencies: `npm install`
2. ✅ Start server: `npm start`
3. ✅ Test in browser: `http://localhost:5000`
4. ✅ Add sample data: Use test-data.js

### Short Term
- [ ] Customize budget percentages
- [ ] Add your actual expenses
- [ ] Review reports and analytics
- [ ] Export your data

### Long Term
- [ ] Deploy to cloud (Heroku/AWS/etc)
- [ ] Add authentication (JWT)
- [ ] Connect to payment systems
- [ ] Add mobile app

---

## 📈 Version Info

- **Version**: 1.0.0
- **Created**: February 19, 2026
- **Status**: Production Ready
- **License**: MIT

---

## 🎉 You're All Set!

Your Smart Budget Manager is ready to use. Start with:

```bash
npm start
```

Then visit: **http://localhost:5000**

**Happy budgeting! 💰**

---

## 📚 Document Map

```
Documentation/
├── README.md           → Project overview & features
├── SETUP_GUIDE.md      → Installation & API reference
├── FEATURES.md         → Complete feature list
└── INDEX.md            → This file (navigation)

Code/
├── Frontend
│   ├── index.html      → 5-page SPA
│   ├── styles.css      → Professional styling
│   └── script.js       → App logic
├── Backend
│   ├── server.js       → Express API
│   └── database.js     → SQLite manager
└── Config
    ├── package.json    → Dependencies
    ├── .env            → Variables
    └── .gitignore      → Git rules

Scripts/
├── start.bat           → Windows startup
├── start.sh            → Mac/Linux startup
└── test-data.js        → Sample data loader
```

---

Last Updated: February 19, 2026
