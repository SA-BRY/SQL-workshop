# 📋 SQL Injection Workshop - Project Summary

## ⚠️ INTENTIONALLY VULNERABLE - EDUCATIONAL USE ONLY

---

## 🎯 Project Completion Status

✅ **All Requirements Met**

### Database (PostgreSQL)
- ✅ Schema with 3 tables (users, products, orders)
- ✅ Seed data with 5 users, 8 products, 5 orders
- ✅ SQL scripts for easy setup

### Backend (Express + Node.js)
- ✅ 5 intentionally vulnerable endpoints
- ✅ Raw SQL queries with string concatenation
- ✅ No parameterized queries
- ✅ No input validation
- ✅ Extensive vulnerability comments
- ✅ PostgreSQL connection via pg driver

### Frontend (React + Vite)
- ✅ 4 pages (Login, Users, Products, Orders)
- ✅ No input validation or sanitization
- ✅ Direct display of server responses
- ✅ Example SQL injection payloads provided
- ✅ Clean, modern UI

### Documentation
- ✅ Comprehensive README.md
- ✅ Quick Start Guide
- ✅ Workshop Instructor Guide
- ✅ Setup instructions
- ✅ Clear warnings about intentional vulnerabilities

---

## 📁 Complete File Structure

```
sql-injection-workshop/
│
├── README.md                    # Main documentation (comprehensive)
├── QUICK_START.md              # 5-minute setup guide
├── WORKSHOP_GUIDE.md           # Instructor guide with lesson plans
├── PROJECT_SUMMARY.md          # This file
├── package.json                # Root package.json for convenience scripts
├── .gitignore                  # Git ignore file
│
├── database/
│   ├── schema.sql              # CREATE DATABASE and tables
│   └── seed.sql                # INSERT sample data
│
├── backend/
│   ├── package.json            # Backend dependencies (express, pg, cors, dotenv)
│   ├── server.js               # Express server with 5 vulnerable endpoints
│   ├── db.js                   # PostgreSQL connection pool
│   └── env-template.txt        # Environment variables template
│
└── frontend/
    ├── package.json            # Frontend dependencies (react, react-router-dom)
    ├── vite.config.js          # Vite configuration with proxy
    ├── index.html              # HTML entry point
    └── src/
        ├── main.jsx            # React entry point
        ├── App.jsx             # Main app with routing
        ├── styles.css          # Global styles (modern, clean UI)
        └── pages/
            ├── Login.jsx       # Vulnerability #1: Auth bypass
            ├── Users.jsx       # Vulnerability #2: Data extraction
            ├── Products.jsx    # Vulnerability #3: Numeric injection
            └── Orders.jsx      # Vulnerability #5: ORDER BY injection
```

---

## 🔓 Vulnerability Summary

### 1. Authentication Bypass (POST /api/login)
**File**: `backend/server.js` (lines ~40-75)  
**Type**: Boolean-based SQL Injection  
**Vulnerable Code**:
```javascript
const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
```
**Attack Example**: `email: admin@example.com' OR '1'='1' --`

---

### 2. Data Extraction (GET /api/users?search=)
**File**: `backend/server.js` (lines ~77-105)  
**Type**: UNION-based SQL Injection  
**Vulnerable Code**:
```javascript
const query = `SELECT id, email, role FROM users WHERE email LIKE '%${search}%' OR role LIKE '%${search}%'`;
```
**Attack Example**: `search: %' OR '1'='1`

---

### 3. Numeric SQL Injection (GET /api/products?min=&max=)
**File**: `backend/server.js` (lines ~107-135)  
**Type**: Numeric-based SQL Injection  
**Vulnerable Code**:
```javascript
const query = `SELECT * FROM products WHERE price >= ${min || 0} AND price <= ${max || 99999}`;
```
**Attack Example**: `min: 0 OR 1=1 --`

---

### 4. Destructive SQL Injection (DELETE /api/users/:id)
**File**: `backend/server.js` (lines ~137-165)  
**Type**: Stacked queries / Mass deletion  
**Vulnerable Code**:
```javascript
const query = `DELETE FROM users WHERE id = ${id}`;
```
**Attack Example**: `id: 1 OR 1=1`

---

### 5. ORDER BY Injection (GET /api/orders?sort=)
**File**: `backend/server.js` (lines ~167-200)  
**Type**: Query logic manipulation  
**Vulnerable Code**:
```javascript
const query = `SELECT ... ORDER BY ${sort || 'orders.id'}`;
```
**Attack Example**: `sort: (CASE WHEN (1=1) THEN id ELSE total END)`

---

## 🚀 Quick Setup Commands

```bash
# 1. Setup Database
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql

# 2. Setup Backend (Terminal 1)
cd backend
npm install
cp env-template.txt .env
npm run dev

# 3. Setup Frontend (Terminal 2)
cd frontend
npm install
npm run dev

# 4. Open Browser
# Visit: http://localhost:5173
```

---

## 🧪 Quick Test Scenarios

### Test 1: Login Bypass ✅
1. Go to http://localhost:5173
2. Email: `admin@example.com' OR '1'='1' --`
3. Password: `anything`
4. Result: Logged in as admin!

### Test 2: Extract All Users ✅
1. Go to Users page
2. Search: `%' OR '1'='1`
3. Result: All users displayed!

### Test 3: Bypass Price Filter ✅
1. Go to Products page
2. Min: `0 OR 1=1 --`
3. Max: `999`
4. Result: All products shown!

### Test 4: Manipulate Sort Order ✅
1. Go to Orders page
2. Sort: `orders.total DESC`
3. Result: Orders sorted by total (descending)

### Test 5: Delete All Users ⚠️
```bash
curl -X DELETE "http://localhost:3000/api/users/1%20OR%201=1"
```
Result: All users deleted! (Reset DB after)

---

## 📊 Database Schema

### Users Table
| Column   | Type    | Description          |
|----------|---------|----------------------|
| id       | SERIAL  | Primary key          |
| email    | TEXT    | User email           |
| password | TEXT    | Plain text password  |
| role     | TEXT    | User role            |

### Products Table
| Column | Type          | Description     |
|--------|---------------|-----------------|
| id     | SERIAL        | Primary key     |
| name   | TEXT          | Product name    |
| price  | NUMERIC(10,2) | Product price   |

### Orders Table
| Column     | Type          | Description          |
|------------|---------------|----------------------|
| id         | SERIAL        | Primary key          |
| user_id    | INTEGER       | Foreign key to users |
| total      | NUMERIC(10,2) | Order total          |
| created_at | TIMESTAMP     | Creation timestamp   |

---

## 🎓 Learning Path

### For Students:
1. Read `README.md` for full context
2. Follow `QUICK_START.md` to setup
3. Try all 5 SQL injection attacks
4. Review vulnerable code in `backend/server.js`
5. Practice fixing vulnerabilities
6. Test that attacks no longer work

### For Instructors:
1. Read `WORKSHOP_GUIDE.md` for lesson plans
2. Setup the application beforehand
3. Test all attack scenarios
4. Prepare live coding environment
5. Have database reset commands ready
6. Emphasize ethical security practices

---

## 🔧 Technology Versions

### Backend
- Node.js: 18+
- Express: ^4.18.2
- pg (node-postgres): ^8.11.3
- cors: ^2.8.5
- dotenv: ^16.3.1

### Frontend
- React: ^18.2.0
- React Router DOM: ^6.20.0
- Vite: ^5.0.8

### Database
- PostgreSQL: 14+

---

## ⚠️ Security Warnings

### DO NOT:
- ❌ Deploy this to production
- ❌ Expose to the internet
- ❌ Use real user data
- ❌ Use this code as a template
- ❌ Test on systems without permission

### ONLY USE FOR:
- ✅ Local development
- ✅ Educational workshops
- ✅ Security training
- ✅ Learning secure coding
- ✅ Understanding vulnerabilities

---

## 🛠️ Maintenance Commands

### Reset Database
```bash
psql -U postgres -c "DROP DATABASE IF EXISTS sql_injection_lab;"
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

### Check Database
```bash
psql -U postgres -d sql_injection_lab -c "SELECT * FROM users;"
psql -U postgres -d sql_injection_lab -c "SELECT * FROM products;"
psql -U postgres -d sql_injection_lab -c "SELECT * FROM orders;"
```

### Restart Services
```bash
# Backend
cd backend && npm run dev

# Frontend
cd frontend && npm run dev
```

---

## 📚 Additional Resources

- **OWASP Top 10**: https://owasp.org/www-project-top-ten/
- **SQL Injection Guide**: https://owasp.org/www-community/attacks/SQL_Injection
- **PortSwigger Academy**: https://portswigger.net/web-security/sql-injection
- **Node-postgres Docs**: https://node-postgres.com/
- **DVWA (Practice)**: https://github.com/digininja/DVWA

---

## ✅ Checklist for Workshop Day

### Before Workshop:
- [ ] PostgreSQL installed and running
- [ ] Database created and seeded
- [ ] Backend running on port 3000
- [ ] Frontend running on port 5173
- [ ] Test all 5 vulnerabilities
- [ ] Prepare backup database
- [ ] Review WORKSHOP_GUIDE.md

### During Workshop:
- [ ] Emphasize educational purpose
- [ ] Demonstrate each vulnerability
- [ ] Show vulnerable code
- [ ] Guide students through fixes
- [ ] Test fixed code together
- [ ] Answer questions
- [ ] Share resources

### After Workshop:
- [ ] Collect feedback
- [ ] Share additional resources
- [ ] Provide homework exercises
- [ ] Remind about ethical use

---

## 🎯 Success Criteria

Students should be able to:
1. ✅ Identify SQL injection vulnerabilities in code
2. ✅ Explain why string concatenation is dangerous
3. ✅ Execute basic SQL injection attacks
4. ✅ Fix vulnerabilities using parameterized queries
5. ✅ Understand the importance of input validation
6. ✅ Apply secure coding practices in their projects

---

## 📞 Support

If you encounter issues:
1. Check `README.md` troubleshooting section
2. Verify PostgreSQL is running
3. Check ports 3000 and 5173 are available
4. Review database connection string
5. Check terminal logs for errors

---

## 📄 License

MIT License - Free for educational use

---

## 🙏 Acknowledgments

This project was created for educational purposes to help developers understand and prevent SQL injection vulnerabilities.

**Remember**: With great power comes great responsibility. Use this knowledge to build secure applications, not to harm others.

---

**Stay Secure! 🔒**

Last Updated: December 2025

