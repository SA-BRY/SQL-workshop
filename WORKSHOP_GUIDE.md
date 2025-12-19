# 🎓 SQL Injection Workshop - Instructor Guide

## Workshop Overview

**Duration**: 2-3 hours  
**Level**: Beginner to Intermediate  
**Prerequisites**: Basic SQL and JavaScript knowledge

---

## Workshop Structure

### Part 1: Introduction (20 minutes)

- What is SQL Injection?
- Why is it dangerous?
- Real-world examples (Equifax, Sony, etc.)
- OWASP Top 10 context

### Part 2: Setup & Demo (15 minutes)

- Clone and setup the application
- Quick walkthrough of the UI
- Demonstrate one successful attack
- Show the vulnerable code

### Part 3: Hands-On Exploitation (45 minutes)

Students attempt all 5 vulnerabilities with guidance.

### Part 4: Code Review (30 minutes)

- Review vulnerable code together
- Identify the security flaws
- Discuss why string concatenation is dangerous

### Part 5: Fixing Vulnerabilities (45 minutes)

- Introduce parameterized queries
- Live coding: fix one endpoint together
- Students fix remaining endpoints
- Test that attacks no longer work

### Part 6: Best Practices & Q&A (15 minutes)

- Input validation
- Principle of least privilege
- Defense in depth
- Additional resources

---

## Detailed Attack Demonstrations

### Vulnerability #1: Authentication Bypass

**Scenario**: "You're a hacker trying to access the admin account without knowing the password."

**Step-by-step**:

1. Open the Login page
2. Explain: "Let's see what happens if we close the SQL string early"
3. Enter: `admin@example.com' OR '1'='1' --`
4. Show the backend logs with the malformed query
5. Explain how `--` comments out the password check
6. Show successful login

**Teaching Points**:

- Single quote closes the string
- `OR '1'='1'` makes condition always true
- `--` is SQL comment syntax
- PostgreSQL also supports `/* */` comments

**Variations to Try**:

```
admin@example.com' --
' OR 1=1 --
' OR 'x'='x
admin@example.com' OR '1'='1
```

---

### Vulnerability #2: Data Extraction

**Scenario**: "You want to see all users in the database, not just search results."

**Step-by-step**:

1. Open Users page
2. Normal search: `john` (shows 1 user)
3. Explain LIKE clause vulnerability
4. Enter: `%' OR '1'='1`
5. Show all users returned
6. Explain UNION attack possibility

**Teaching Points**:

- LIKE wildcards (`%`)
- Boolean-based injection
- UNION SELECT for data extraction
- Column count matching

**Advanced Attack** (if time permits):

```sql
%' UNION SELECT id, email, password FROM users --
```

---

### Vulnerability #3: Numeric Injection

**Scenario**: "Price filters can be manipulated to show all products."

**Step-by-step**:

1. Open Products page
2. Normal filter: Min=100, Max=500
3. Explain: "Numbers aren't validated either"
4. Enter Min: `0 OR 1=1 --`
5. Show all products regardless of price

**Teaching Points**:

- Numeric fields are also vulnerable
- Type coercion doesn't protect you
- Always validate and parameterize

**Variations**:

```
Min: 0 OR 1=1
Max: 999999 OR '1'='1
Min: -1 UNION SELECT id, email, password FROM users --
```

---

### Vulnerability #4: Destructive Injection

**Scenario**: "DELETE operations can be weaponized to delete all records."

**⚠️ WARNING**: This actually deletes data! Have students reset DB after.

**Step-by-step**:

1. Use curl or Postman
2. Normal: `DELETE /api/users/4`
3. Malicious: `DELETE /api/users/1 OR 1=1`
4. Show that ALL users are deleted
5. Reset database: `psql -U postgres -f database/seed.sql`

**Teaching Points**:

- Most dangerous type of injection
- Can lead to data loss
- Stacked queries can DROP tables
- Always backup before testing!

**Extreme Example** (explain but don't execute):

```
1; DROP TABLE users; --
```

---

### Vulnerability #5: ORDER BY Injection

**Scenario**: "Sorting parameters can leak data through blind injection."

**Step-by-step**:

1. Open Orders page
2. Normal sort: `orders.id`
3. Try: `orders.total DESC` (works)
4. Try: `(CASE WHEN (1=1) THEN orders.id ELSE orders.total END)`
5. Explain conditional logic exploitation

**Teaching Points**:

- ORDER BY can't use parameterized queries traditionally
- Whitelist approach is needed
- Blind SQL injection techniques
- Time-based attacks possible

**Advanced** (demonstrate concept):

```sql
(CASE WHEN (SELECT password FROM users WHERE id=1) LIKE 'a%'
 THEN orders.id ELSE orders.total END)
```

---

## Code Review Session

### Show Vulnerable Code

**Example from Login**:

```javascript
const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
```

**Ask Students**:

- What's wrong with this code?
- Where does user input go?
- How is it different from normal string concatenation?

### Show Secure Code

**Fixed Version**:

```javascript
const query = "SELECT * FROM users WHERE email = $1 AND password = $2";
const result = await pool.query(query, [email, password]);
```

**Explain**:

- `$1`, `$2` are placeholders
- Values array is separate
- Database treats input as data, not code
- No way to break out of the string

---

## Fixing Exercise

### Step 1: Fix Login Together (Live Coding)

**Before**:

```javascript
const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
const result = await pool.query(query);
```

**After**:

```javascript
const query = "SELECT * FROM users WHERE email = $1 AND password = $2";
const result = await pool.query(query, [email, password]);
```

**Test**: Try the injection again - it should fail!

### Step 2: Students Fix Remaining Endpoints

Give students 20-30 minutes to fix:

- `/api/users` (search)
- `/api/products` (min/max)
- `/api/users/:id` (delete)
- `/api/orders` (sort - requires whitelist approach)

### Step 3: Review Solutions

**Users Search**:

```javascript
const query =
  "SELECT id, email, role FROM users WHERE email LIKE $1 OR role LIKE $1";
const result = await pool.query(query, [`%${search}%`]);
```

**Products Filter**:

```javascript
const query = "SELECT * FROM products WHERE price >= $1 AND price <= $2";
const result = await pool.query(query, [min || 0, max || 99999]);
```

**Delete User**:

```javascript
const query = "DELETE FROM users WHERE id = $1";
const result = await pool.query(query, [id]);
```

**Orders Sort** (Whitelist Approach):

```javascript
const allowedSorts = {
  id: "orders.id",
  total: "orders.total",
  date: "orders.created_at",
};

const sortField = allowedSorts[sort] || "orders.id";
const query = `SELECT ... ORDER BY ${sortField}`;
```

---

## Additional Best Practices

### 1. Input Validation

```javascript
// Validate email format
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  return res.status(400).json({ error: "Invalid email" });
}

// Validate numeric input
const minPrice = parseInt(min, 10);
if (isNaN(minPrice) || minPrice < 0) {
  return res.status(400).json({ error: "Invalid min price" });
}
```

### 2. Principle of Least Privilege

```javascript
// Database user should only have necessary permissions
// Don't use superuser for application queries
// CREATE USER app_user WITH PASSWORD 'secure_password';
// GRANT SELECT, INSERT, UPDATE ON users TO app_user;
```

### 3. Error Handling

```javascript
// Don't expose SQL errors to users
catch (error) {
  console.error('Database error:', error);
  res.status(500).json({ error: 'Internal server error' });
  // Don't send: error.message (leaks SQL structure)
}
```

### 4. Use ORM (Optional)

```javascript
// Sequelize, Prisma, TypeORM provide built-in protection
// But you still need to be careful with raw queries!
```

---

## Common Student Questions

### Q: "Can't we just escape special characters?"

**A**: Escaping is error-prone and database-specific. Parameterized queries are the gold standard. Show example:

```javascript
// BAD - manual escaping
const email = req.body.email.replace(/'/g, "''");

// GOOD - parameterized
const result = await pool.query("SELECT * FROM users WHERE email = $1", [
  email,
]);
```

### Q: "What about NoSQL databases?"

**A**: NoSQL has similar injection vulnerabilities! Example:

```javascript
// MongoDB NoSQL Injection
db.users.find({ email: req.body.email }); // Vulnerable if email is an object
// Attack: { "$ne": null } returns all users
```

### Q: "How do hackers find these vulnerabilities?"

**A**:

- Manual testing (like we did)
- Automated scanners (SQLMap, Burp Suite)
- Code review
- Error messages that leak SQL structure

### Q: "Are prepared statements the same as parameterized queries?"

**A**: Yes, they're the same concept. Different databases call them different things:

- PostgreSQL: Parameterized queries
- MySQL: Prepared statements
- SQL Server: Parameterized queries
- Oracle: Bind variables

---

## Workshop Wrap-Up

### Key Takeaways (Recap)

1. ✅ **Never trust user input**
2. ✅ **Always use parameterized queries**
3. ✅ **Validate and sanitize input**
4. ✅ **Use least privilege for database users**
5. ✅ **Don't expose error details to users**
6. ✅ **Keep frameworks and libraries updated**
7. ✅ **Use security scanning tools**

### Resources to Share

- OWASP SQL Injection: https://owasp.org/www-community/attacks/SQL_Injection
- PortSwigger Academy: https://portswigger.net/web-security/sql-injection
- Node-postgres docs: https://node-postgres.com/
- SQLMap (testing tool): https://sqlmap.org/

### Next Steps

1. Practice on other vulnerable apps (DVWA, WebGoat)
2. Learn about other OWASP Top 10 vulnerabilities
3. Study secure coding guidelines
4. Contribute to security testing in your projects

---

## Troubleshooting During Workshop

### PostgreSQL Not Running

```bash
# macOS
brew services start postgresql@14

# Linux
sudo systemctl start postgresql

# Check status
psql -U postgres -c "SELECT version();"
```

### Port Conflicts

```bash
# Find process using port 3000
lsof -i :3000
kill -9 <PID>

# Or change port in backend/.env
PORT=3001
```

### Database Reset

```bash
psql -U postgres -c "DROP DATABASE IF EXISTS sql_injection_lab;"
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

---

## Time Management Tips

**If Running Short on Time**:

- Skip Vulnerability #4 (destructive)
- Focus on #1 (login) and #2 (data extraction)
- Do fixing exercise as homework

**If Extra Time**:

- Discuss blind SQL injection
- Show SQLMap automated exploitation
- Cover second-order SQL injection
- Discuss WAF bypasses

---

## Assessment Ideas

### Quiz Questions

1. What makes parameterized queries secure?
2. Name 3 types of SQL injection
3. How does the `--` comment help attackers?
4. Why is input validation not enough?

### Practical Exercise

"Fix all 5 vulnerabilities and submit your code. Include tests that prove the attacks no longer work."

### Bonus Challenge

"Add rate limiting and logging to detect SQL injection attempts."

---

**Good luck with your workshop! 🎓**

Remember: The goal is to teach **prevention**, not exploitation. Always emphasize ethical security practices.
