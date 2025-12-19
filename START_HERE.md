# 🚀 START HERE - SQL Injection Workshop

## ⚠️⚠️⚠️ CRITICAL WARNING ⚠️⚠️⚠️

**THIS APPLICATION IS INTENTIONALLY VULNERABLE TO SQL INJECTION**

- ❌ DO NOT deploy to production
- ❌ DO NOT expose to the internet  
- ❌ DO NOT use real data
- ✅ ONLY for educational purposes
- ✅ ONLY on local systems

---

## 📚 What Is This Project?

This is a **full-stack JavaScript application** designed for **SQL injection security training**. It contains **5 intentional vulnerabilities** to help you learn:

- How SQL injection attacks work
- How to identify vulnerable code
- How to exploit vulnerabilities (ethically)
- How to fix vulnerabilities properly

---

## 🎯 Quick Overview

### Technology Stack
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Language**: JavaScript (no TypeScript)

### What's Included
- ✅ 5 vulnerable endpoints (authentication, search, filter, delete, sort)
- ✅ 4 React pages with no input validation
- ✅ PostgreSQL database with sample data
- ✅ Extensive documentation (6,000+ lines)
- ✅ Example SQL injection payloads
- ✅ Workshop instructor guide

---

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm

### Step 1: Setup Database
```bash
# Create database and add sample data
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

### Step 2: Start Backend (Terminal 1)
```bash
cd backend
npm install
cp env-template.txt .env
npm run dev
```

### Step 3: Start Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```

### Step 4: Open Browser
Visit: **http://localhost:5173**

---

## 🧪 Quick Test

### Test SQL Injection Attack

1. Go to the **Login page**
2. Enter:
   - Email: `admin@example.com' OR '1'='1' --`
   - Password: `anything`
3. Click **Login**
4. ✅ You should be logged in as admin!

**Congratulations! You just performed a SQL injection attack!** 🎉

---

## 📖 What to Read Next

### If you're a STUDENT:
1. **[README.md](README.md)** - Complete guide (start here!)
2. **[EXPLOITATION_EXAMPLES.md](EXPLOITATION_EXAMPLES.md)** - Try all attacks
3. **[ARCHITECTURE.md](ARCHITECTURE.md)** - Understand how it works

### If you're an INSTRUCTOR:
1. **[WORKSHOP_GUIDE.md](WORKSHOP_GUIDE.md)** - Lesson plans
2. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Quick overview
3. **[EXPLOITATION_EXAMPLES.md](EXPLOITATION_EXAMPLES.md)** - Demo attacks

### If you're in a HURRY:
1. **[QUICK_START.md](QUICK_START.md)** - Fast setup
2. Try the quick test above
3. Come back later for details

---

## 📁 Project Structure

```
sql-injection-workshop/
├── 📄 START_HERE.md              ← You are here!
├── 📄 README.md                  ← Main documentation
├── 📄 QUICK_START.md             ← 5-minute setup
├── 📄 WORKSHOP_GUIDE.md          ← For instructors
├── 📄 EXPLOITATION_EXAMPLES.md   ← Attack payloads
├── 📄 ARCHITECTURE.md            ← System design
├── 📄 PROJECT_SUMMARY.md         ← Overview
├── 📄 INDEX.md                   ← Documentation index
├── 📄 FOLDER_STRUCTURE.txt       ← File organization
│
├── 📁 database/
│   ├── schema.sql                ← Database setup
│   └── seed.sql                  ← Sample data
│
├── 📁 backend/
│   ├── server.js                 ← ❌ 5 vulnerable endpoints
│   ├── db.js                     ← Database connection
│   ├── package.json              ← Dependencies
│   └── env-template.txt          ← Config template
│
└── 📁 frontend/
    ├── src/
    │   ├── App.jsx               ← Main app
    │   ├── pages/
    │   │   ├── Login.jsx         ← ❌ Vulnerability #1
    │   │   ├── Users.jsx         ← ❌ Vulnerability #2
    │   │   ├── Products.jsx      ← ❌ Vulnerability #3
    │   │   └── Orders.jsx        ← ❌ Vulnerability #5
    │   └── styles.css            ← Modern UI
    ├── package.json
    └── vite.config.js
```

---

## 🔓 The 5 Vulnerabilities

### 1. 🔓 Authentication Bypass
**Endpoint**: `POST /api/login`  
**Attack**: `email: admin@example.com' OR '1'='1' --`  
**Impact**: Login without knowing password

### 2. 📊 Data Extraction  
**Endpoint**: `GET /api/users?search=`  
**Attack**: `search: %' OR '1'='1`  
**Impact**: Extract all user data

### 3. 💰 Numeric Injection
**Endpoint**: `GET /api/products?min=&max=`  
**Attack**: `min: 0 OR 1=1 --`  
**Impact**: Bypass price filters

### 4. 🗑️ Destructive Injection
**Endpoint**: `DELETE /api/users/:id`  
**Attack**: `id: 1 OR 1=1`  
**Impact**: Delete all users

### 5. 📦 ORDER BY Injection
**Endpoint**: `GET /api/orders?sort=`  
**Attack**: `sort: (CASE WHEN (1=1) THEN id ELSE total END)`  
**Impact**: Manipulate query logic

---

## 🎓 Learning Path

### Beginner (2-3 hours)
1. ✅ Setup the application
2. ✅ Try all 5 SQL injection attacks
3. ✅ Read about each vulnerability
4. ✅ Review the vulnerable code
5. ✅ Understand why it's vulnerable

### Intermediate (4-6 hours)
1. ✅ Complete beginner path
2. ✅ Study the architecture
3. ✅ Try advanced exploitation techniques
4. ✅ Practice fixing the vulnerabilities
5. ✅ Test that fixes work

### Advanced (8+ hours)
1. ✅ Complete intermediate path
2. ✅ Implement all security layers
3. ✅ Add authentication & authorization
4. ✅ Implement rate limiting
5. ✅ Add comprehensive logging
6. ✅ Teach others

---

## 🛠️ Troubleshooting

### PostgreSQL not running?
```bash
# macOS
brew services start postgresql@14

# Linux
sudo systemctl start postgresql
```

### Port already in use?
```bash
# Find what's using port 3000
lsof -i :3000

# Kill it
kill -9 <PID>
```

### Database doesn't exist?
```bash
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

### Need to reset everything?
```bash
psql -U postgres -c "DROP DATABASE IF EXISTS sql_injection_lab;"
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

---

## 📚 Documentation Guide

| Document | Purpose | Read When |
|----------|---------|-----------|
| **START_HERE.md** | Quick intro | First time |
| **README.md** | Complete guide | Want details |
| **QUICK_START.md** | Fast setup | In a hurry |
| **WORKSHOP_GUIDE.md** | Teaching | Instructor |
| **EXPLOITATION_EXAMPLES.md** | Attacks | Testing |
| **ARCHITECTURE.md** | Design | Understanding |
| **PROJECT_SUMMARY.md** | Overview | Quick ref |
| **INDEX.md** | Navigation | Finding docs |

---

## ✅ Success Checklist

After completing this workshop, you should be able to:

- [ ] Explain what SQL injection is
- [ ] Identify vulnerable code patterns
- [ ] Execute basic SQL injection attacks
- [ ] Understand why string concatenation is dangerous
- [ ] Fix vulnerabilities using parameterized queries
- [ ] Validate and sanitize user input
- [ ] Apply defense in depth principles
- [ ] Recognize the importance of security

---

## 🎯 Next Steps

### Right Now
1. ✅ Setup the application (5 minutes)
2. ✅ Try the quick test above
3. ✅ Read [README.md](README.md) for full details

### Today
1. ✅ Try all 5 vulnerabilities
2. ✅ Read [EXPLOITATION_EXAMPLES.md](EXPLOITATION_EXAMPLES.md)
3. ✅ Review the vulnerable code

### This Week
1. ✅ Study [ARCHITECTURE.md](ARCHITECTURE.md)
2. ✅ Practice fixing vulnerabilities
3. ✅ Test your fixes

### This Month
1. ✅ Apply learnings to your projects
2. ✅ Share knowledge with your team
3. ✅ Practice on other vulnerable apps (DVWA, WebGoat)

---

## 🔗 Quick Links

- **Setup**: [QUICK_START.md](QUICK_START.md)
- **Full Guide**: [README.md](README.md)
- **Attacks**: [EXPLOITATION_EXAMPLES.md](EXPLOITATION_EXAMPLES.md)
- **Teaching**: [WORKSHOP_GUIDE.md](WORKSHOP_GUIDE.md)
- **Architecture**: [ARCHITECTURE.md](ARCHITECTURE.md)
- **All Docs**: [INDEX.md](INDEX.md)

---

## 💡 Pro Tips

### For Learning
- 💡 Start with simple attacks, then try advanced ones
- 💡 Read the code comments - they explain everything
- 💡 Use browser DevTools to see requests/responses
- 💡 Try variations of each attack
- 💡 Understand WHY each attack works

### For Teaching
- 💡 Demo one attack live before students try
- 💡 Have database reset commands ready
- 💡 Emphasize ethical use throughout
- 💡 Show both vulnerable and secure code
- 💡 Leave time for Q&A

### For Testing
- 💡 Use curl for precise control
- 💡 Check backend logs to see queries
- 💡 Reset database after destructive tests
- 💡 Try encoding variations (%27 = ')
- 💡 Test with different browsers

---

## ⚖️ Ethical Guidelines

### DO ✅
- Learn for defensive purposes
- Test on your own systems
- Get permission before testing
- Report vulnerabilities responsibly
- Help others learn securely

### DON'T ❌
- Test without authorization
- Use for malicious purposes
- Access unauthorized data
- Cause harm or damage
- Share exploits irresponsibly

---

## 🆘 Need Help?

### Common Issues
1. **Can't connect to database** → Check PostgreSQL is running
2. **Port in use** → Kill the process or change port
3. **Module not found** → Run `npm install`
4. **Database not found** → Run schema.sql
5. **Attack not working** → Check backend logs

### Getting Support
1. Check [README.md](README.md) troubleshooting section
2. Review [QUICK_START.md](QUICK_START.md)
3. Verify all services are running
4. Check terminal logs for errors
5. Try resetting the database

---

## 📊 Project Stats

- **Total Files**: 20+
- **Code Lines**: 3,000+
- **Documentation**: 6,000+ lines
- **Vulnerabilities**: 5
- **Pages**: 4
- **Endpoints**: 5
- **Tables**: 3

---

## 🎉 Ready to Start?

### Option 1: Quick Start (Recommended)
```bash
# Terminal 1: Database
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql

# Terminal 2: Backend
cd backend && npm install && cp env-template.txt .env && npm run dev

# Terminal 3: Frontend
cd frontend && npm install && npm run dev

# Browser: http://localhost:5173
```

### Option 2: Read First
Start with [README.md](README.md) for complete understanding.

### Option 3: Jump to Attacks
Go straight to [EXPLOITATION_EXAMPLES.md](EXPLOITATION_EXAMPLES.md).

---

## 🔒 Final Reminder

**This application is INTENTIONALLY INSECURE for educational purposes.**

- Never deploy it publicly
- Never use in production
- Never store real data
- Always practice ethical security testing

**Use this knowledge to BUILD SECURE applications, not to EXPLOIT others.**

---

## 🎓 Happy Learning!

You're about to learn one of the most important web security topics. SQL injection has caused some of the biggest data breaches in history.

By understanding how it works, you'll be able to:
- Write more secure code
- Identify vulnerabilities in code reviews
- Protect your applications and users
- Contribute to a more secure web

**Let's get started!** 🚀

---

**Next Step**: Choose your path above and begin your SQL injection security journey!

Stay curious. Stay ethical. Stay secure. 🔒

