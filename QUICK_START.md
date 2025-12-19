# 🚀 Quick Start Guide

## ⚠️ WARNING: INTENTIONALLY VULNERABLE APPLICATION

This is an **educational security lab**. Do not deploy to production!

---

## Setup (5 minutes)

### 1. Database Setup
```bash
# Create database and seed data
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

### 2. Backend Setup
```bash
cd backend
npm install
cp env-template.txt .env
npm run dev
```

Expected output:
```
⚠️⚠️⚠️  WARNING: VULNERABLE APPLICATION RUNNING  ⚠️⚠️⚠️
🚀 Server running on http://localhost:3000
```

### 3. Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```

Expected output:
```
➜  Local:   http://localhost:5173/
```

### 4. Open Browser
Visit: `http://localhost:5173`

---

## Quick Test

### Test #1: Login Bypass
1. Go to Login page
2. Email: `admin@example.com' OR '1'='1' --`
3. Password: `anything`
4. Click Login
5. ✅ You should be logged in as admin!

### Test #2: Extract All Users
1. Go to Users page
2. Search: `%' OR '1'='1`
3. Click Search
4. ✅ You should see ALL users!

---

## Credentials (Normal Login)

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | admin123 | admin |
| john@example.com | password123 | user |
| jane@example.com | securepass | user |

---

## Reset Database

If you mess up the data:
```bash
psql -U postgres -c "DROP DATABASE IF EXISTS sql_injection_lab;"
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

---

## Need More Help?

Read the full `README.md` for:
- Detailed explanations of each vulnerability
- More SQL injection examples
- Troubleshooting guide
- Learning objectives

---

**Happy (Safe) Hacking! 🔓**

