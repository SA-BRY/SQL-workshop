/**
 * LOGIN PAGE - VULNERABILITY #1: Authentication Bypass
 *
 * ❌ VULNERABLE: No input validation or sanitization
 * Sends raw user input directly to the backend
 *
 * SQL Injection Examples:
 * - Email: admin@example.com' OR '1'='1' --
 * - Email: admin@example.com' OR '1'='1
 * - Email: ' OR 1=1 --
 */

import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ❌ VULNERABLE: No input validation or sanitization
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // ❌ Sending raw, unsanitized user input
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2 className="page-title">🔓 Login Page</h2>

      <div className="vulnerability-note">
        <strong>
          ❌ VULNERABILITY: Authentication Bypass via SQL Injection
        </strong>
        <p>
          This login form concatenates user input directly into SQL queries
          without parameterization.
        </p>
      </div>

      <form onSubmit={handleLogin} className="form">
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="text"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password123"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="examples">
        <h4>💡 Try these SQL Injection attacks:</h4>
        <code>Email: admin@example.com' OR '1'='1' --</code>
        <code>Email: admin@example.com' OR '1'='1</code>
        <code>Email: ' OR 1=1 --</code>
        <code>Email: admin@example.com' --</code>
        <p>
          <small>Password can be anything when using these injections</small>
        </p>
      </div>

      {result && (
        <div className={`result ${result.success ? "success" : "error"}`}>
          <h3>{result.success ? "✅ Success" : "❌ Error"}</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Login;
