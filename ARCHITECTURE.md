# 🏗️ SQL Injection Workshop - Architecture Overview

## ⚠️ INTENTIONALLY VULNERABLE ARCHITECTURE

This document explains how the vulnerable application is structured and how data flows through the system.

---

## 📊 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                          │
│                     http://localhost:5173                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP Requests
                             │ (with malicious input)
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REACT FRONTEND (Vite)                      │
│                     Port: 5173 (Development)                    │
├─────────────────────────────────────────────────────────────────┤
│  Components:                                                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Login   │  │  Users   │  │ Products │  │  Orders  │      │
│  │  Page    │  │  Page    │  │  Page    │  │  Page    │      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
│                                                                 │
│  ❌ NO input validation                                        │
│  ❌ NO sanitization                                            │
│  ❌ NO escaping                                                │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ Vite Proxy
                             │ /api/* → http://localhost:3000
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   EXPRESS BACKEND (Node.js)                     │
│                        Port: 3000                               │
├─────────────────────────────────────────────────────────────────┤
│  Vulnerable Endpoints:                                          │
│  ┌────────────────────────────────────────────────────────┐   │
│  │ POST   /api/login                                      │   │
│  │ GET    /api/users?search=                              │   │
│  │ GET    /api/products?min=&max=                         │   │
│  │ DELETE /api/users/:id                                  │   │
│  │ GET    /api/orders?sort=                               │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ❌ String concatenation for SQL queries                       │
│  ❌ NO parameterized queries                                   │
│  ❌ NO input validation                                        │
│  ❌ NO authentication middleware                               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ pg (node-postgres)
                             │ Connection Pool
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   POSTGRESQL DATABASE                           │
│                 Database: sql_injection_lab                     │
│                        Port: 5432                               │
├─────────────────────────────────────────────────────────────────┤
│  Tables:                                                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                     │
│  │  users   │  │ products │  │  orders  │                     │
│  ├──────────┤  ├──────────┤  ├──────────┤                     │
│  │ id       │  │ id       │  │ id       │                     │
│  │ email    │  │ name     │  │ user_id  │                     │
│  │ password │  │ price    │  │ total    │                     │
│  │ role     │  └──────────┘  │ created  │                     │
│  └──────────┘                 └──────────┘                     │
│                                                                 │
│  ⚠️  Executes malicious SQL directly                           │
│  ⚠️  No stored procedures or views for protection              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Examples

### Example 1: Normal Login Flow

```
1. User enters credentials:
   Email: admin@example.com
   Password: admin123

2. Frontend sends POST request:
   POST /api/login
   Body: {"email":"admin@example.com","password":"admin123"}

3. Backend builds SQL query:
   const query = `SELECT * FROM users WHERE email = 'admin@example.com' AND password = 'admin123'`;

4. PostgreSQL executes query:
   Returns: {id: 1, email: 'admin@example.com', role: 'admin'}

5. Backend sends response:
   {success: true, user: {...}}

6. Frontend displays success message
```

### Example 2: SQL Injection Attack Flow

```
1. Attacker enters malicious input:
   Email: admin@example.com' OR '1'='1' --
   Password: anything

2. Frontend sends POST request (no validation):
   POST /api/login
   Body: {"email":"admin@example.com' OR '1'='1' --","password":"anything"}

3. Backend builds MALICIOUS SQL query:
   const query = `SELECT * FROM users WHERE email = 'admin@example.com' OR '1'='1' --' AND password = 'anything'`;

4. PostgreSQL executes MALICIOUS query:
   Query becomes: SELECT * FROM users WHERE email = 'admin@example.com' OR '1'='1'
   (The -- comments out the rest)
   Returns: ALL users (first one is admin)

5. Backend sends response:
   {success: true, user: {id: 1, email: 'admin@example.com', role: 'admin'}}

6. Attacker is logged in as admin! 🚨
```

---

## 🔓 Vulnerability Flow Diagrams

### Vulnerability #1: Authentication Bypass

```
┌──────────────┐
│   Attacker   │
└──────┬───────┘
       │
       │ Input: admin@example.com' OR '1'='1' --
       │
       ▼
┌──────────────────────────────────────────────────────┐
│  Frontend (Login.jsx)                                │
│  ❌ No validation                                    │
│  Sends: {"email":"admin@example.com' OR '1'='1' --"} │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  Backend (server.js)                                 │
│  ❌ String concatenation                             │
│  Query: SELECT * FROM users WHERE email = '...'      │
│  Becomes: ... WHERE email = 'admin' OR '1'='1' --'   │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  PostgreSQL                                          │
│  Executes: SELECT * FROM users WHERE ... OR '1'='1'  │
│  Returns: ALL users                                  │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  Result: Attacker logged in as admin! 🚨             │
└──────────────────────────────────────────────────────┘
```

### Vulnerability #2: Data Extraction

```
┌──────────────┐
│   Attacker   │
└──────┬───────┘
       │
       │ Input: %' OR '1'='1
       │
       ▼
┌──────────────────────────────────────────────────────┐
│  Frontend (Users.jsx)                                │
│  ❌ No sanitization                                  │
│  Sends: GET /api/users?search=%' OR '1'='1           │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  Backend (server.js)                                 │
│  ❌ String concatenation in LIKE                     │
│  Query: ... WHERE email LIKE '%..%' OR role LIKE ... │
│  Becomes: ... WHERE email LIKE '%%' OR '1'='1%' ...  │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  PostgreSQL                                          │
│  Executes: ... WHERE ... OR '1'='1'                  │
│  Returns: ALL users with ALL data                    │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  Result: All user data exposed! 🚨                   │
└──────────────────────────────────────────────────────┘
```

### Vulnerability #3: Numeric Injection

```
┌──────────────┐
│   Attacker   │
└──────┬───────┘
       │
       │ Input: min=0 OR 1=1 --
       │
       ▼
┌──────────────────────────────────────────────────────┐
│  Frontend (Products.jsx)                             │
│  ❌ No validation                                    │
│  Sends: GET /api/products?min=0 OR 1=1 --&max=999    │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  Backend (server.js)                                 │
│  ❌ Direct numeric injection                         │
│  Query: ... WHERE price >= 0 OR 1=1 -- AND price ... │
│  Becomes: ... WHERE price >= 0 OR 1=1                │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  PostgreSQL                                          │
│  Executes: ... WHERE price >= 0 OR 1=1               │
│  Returns: ALL products regardless of price           │
└──────────────────┬───────────────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────────────┐
│  Result: Price filter bypassed! 🚨                   │
└──────────────────────────────────────────────────────┘
```

---

## 🛡️ Secure Architecture (How It Should Be)

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REACT FRONTEND                             │
│  ✅ Input validation (client-side)                             │
│  ✅ Type checking                                               │
│  ✅ Length limits                                               │
│  ✅ Format validation                                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   EXPRESS BACKEND                               │
│  ✅ Input validation (server-side)                             │
│  ✅ Parameterized queries ($1, $2, etc.)                       │
│  ✅ Authentication middleware                                   │
│  ✅ Rate limiting                                               │
│  ✅ Error handling (no SQL errors exposed)                     │
│  ✅ Logging & monitoring                                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   POSTGRESQL DATABASE                           │
│  ✅ Least privilege (limited user permissions)                 │
│  ✅ Prepared statements                                         │
│  ✅ Stored procedures (optional)                                │
│  ✅ Database-level constraints                                  │
│  ✅ Audit logging                                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔍 Code Comparison: Vulnerable vs Secure

### Login Endpoint

#### ❌ VULNERABLE (Current Implementation)

```javascript
// backend/server.js
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  // ❌ String concatenation - VULNERABLE!
  const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
  
  const result = await pool.query(query);
  
  if (result.rows.length > 0) {
    res.json({ success: true, user: result.rows[0] });
  } else {
    res.status(401).json({ success: false });
  }
});
```

#### ✅ SECURE (How It Should Be)

```javascript
// Secure version with parameterized queries
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  // ✅ Input validation
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  // ✅ Parameterized query - SECURE!
  const query = 'SELECT id, email, role FROM users WHERE email = $1 AND password = $2';
  const result = await pool.query(query, [email, password]);
  
  if (result.rows.length > 0) {
    // ✅ Don't expose password in response
    res.json({ success: true, user: result.rows[0] });
  } else {
    // ✅ Generic error message
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});
```

---

## 📦 Component Breakdown

### Frontend Components

```
src/
├── main.jsx                 # React entry point
├── App.jsx                  # Router + Navigation
├── styles.css               # Global styles
└── pages/
    ├── Login.jsx            # Login form
    ├── Users.jsx            # User search
    ├── Products.jsx         # Product filter
    └── Orders.jsx           # Order list with sort
```

**Each Page Component**:
1. Manages local state (useState)
2. Handles form submission
3. Makes fetch() request to backend
4. Displays results or errors
5. Shows example SQL injection payloads

### Backend Endpoints

```
server.js
├── POST   /api/login        # Authentication
├── GET    /api/users        # User search
├── GET    /api/products     # Product filter
├── DELETE /api/users/:id    # Delete user
├── GET    /api/orders       # Order list
└── GET    /api/health       # Health check
```

**Each Endpoint**:
1. Extracts user input from request
2. ❌ Builds SQL query with string concatenation
3. Executes query against PostgreSQL
4. Returns results or error
5. Logs query to console

### Database Tables

```
sql_injection_lab
├── users
│   ├── id (SERIAL PRIMARY KEY)
│   ├── email (TEXT)
│   ├── password (TEXT)
│   └── role (TEXT)
├── products
│   ├── id (SERIAL PRIMARY KEY)
│   ├── name (TEXT)
│   └── price (NUMERIC)
└── orders
    ├── id (SERIAL PRIMARY KEY)
    ├── user_id (INTEGER FK)
    ├── total (NUMERIC)
    └── created_at (TIMESTAMP)
```

---

## 🔄 Request/Response Flow

### Example: User Search

```
1. USER ACTION
   User types "%' OR '1'='1" in search box
   
2. FRONTEND (Users.jsx)
   - State: search = "%' OR '1'='1"
   - On submit: fetch(`/api/users?search=${search}`)
   - No validation or encoding
   
3. VITE PROXY
   - Proxies /api/* to http://localhost:3000
   - Request: GET /api/users?search=%' OR '1'='1
   
4. BACKEND (server.js)
   - Extracts: search = "%' OR '1'='1"
   - Builds query: SELECT ... WHERE email LIKE '%%' OR '1'='1%' ...
   - Executes against PostgreSQL
   
5. DATABASE (PostgreSQL)
   - Receives malicious query
   - Executes: WHERE ... OR '1'='1
   - Returns: ALL users
   
6. BACKEND RESPONSE
   - Status: 200 OK
   - Body: {success: true, users: [...all users...]}
   
7. FRONTEND DISPLAY
   - Renders table with ALL users
   - Attacker sees all user data! 🚨
```

---

## 🎯 Attack Surface Analysis

### Entry Points (Where Attackers Can Inject)

1. **Login Form**
   - Email field → `email` parameter
   - Password field → `password` parameter

2. **User Search**
   - Search input → `search` query parameter

3. **Product Filter**
   - Min price → `min` query parameter
   - Max price → `max` query parameter

4. **Delete User**
   - User ID → `:id` URL parameter

5. **Order Sort**
   - Sort field → `sort` query parameter

### Vulnerable Code Patterns

```javascript
// Pattern 1: String concatenation in WHERE clause
const query = `SELECT * FROM users WHERE email = '${email}'`;

// Pattern 2: String concatenation in LIKE clause
const query = `SELECT * FROM users WHERE email LIKE '%${search}%'`;

// Pattern 3: Direct numeric injection
const query = `SELECT * FROM products WHERE price >= ${min}`;

// Pattern 4: String concatenation in DELETE
const query = `DELETE FROM users WHERE id = ${id}`;

// Pattern 5: String concatenation in ORDER BY
const query = `SELECT * FROM orders ORDER BY ${sort}`;
```

---

## 🛡️ Defense Layers (Missing in This App)

This application intentionally lacks ALL security layers:

```
❌ Layer 1: Client-side validation (Frontend)
❌ Layer 2: Server-side validation (Backend)
❌ Layer 3: Parameterized queries (Backend)
❌ Layer 4: Input sanitization (Backend)
❌ Layer 5: Authentication/Authorization (Backend)
❌ Layer 6: Rate limiting (Backend)
❌ Layer 7: Database permissions (Database)
❌ Layer 8: Error handling (Backend)
❌ Layer 9: Logging/Monitoring (Backend)
❌ Layer 10: WAF (Web Application Firewall)
```

**A secure application would have ALL of these layers!**

---

## 📊 Technology Stack Details

### Frontend Stack

```
React 18
├── React Router DOM 6 (routing)
├── Vite 5 (build tool)
└── Native fetch API (HTTP requests)

No additional libraries:
❌ No form validation library
❌ No HTTP client (axios)
❌ No state management (Redux)
❌ No UI framework (Material-UI)
```

### Backend Stack

```
Node.js 18+
├── Express 4 (web framework)
├── pg 8 (PostgreSQL driver)
├── cors (CORS middleware)
└── dotenv (environment variables)

No additional libraries:
❌ No ORM (Sequelize, Prisma)
❌ No validation library (Joi, Yup)
❌ No authentication (Passport, JWT)
❌ No rate limiting
```

### Database Stack

```
PostgreSQL 14+
└── Native SQL (no stored procedures)

No additional features:
❌ No row-level security
❌ No prepared statements
❌ No database-level validation
❌ No audit logging
```

---

## 🎓 Learning Points

### What This Architecture Teaches

1. **How SQL Injection Works**
   - User input flows directly into SQL queries
   - No barriers between input and database
   - String concatenation is the root cause

2. **Why Multiple Layers Matter**
   - One layer of defense is not enough
   - Defense in depth principle
   - Each layer catches different attacks

3. **How to Fix It**
   - Use parameterized queries
   - Validate all input
   - Apply least privilege
   - Handle errors properly

4. **Real-world Impact**
   - Data breaches
   - Authentication bypass
   - Data loss
   - System compromise

---

## 🔄 Comparison: Before and After Fixes

### Before (Vulnerable)

```
User Input → Frontend (no validation) → Backend (string concat) → Database (executes anything)
```

### After (Secure)

```
User Input → Frontend (validation) → Backend (validation + parameterized queries) → Database (limited permissions)
```

---

**Remember: This architecture is intentionally insecure for educational purposes!**

Never build production applications this way. Always use parameterized queries, input validation, and defense in depth.

🔒 Stay Secure!

