/**
 * USERS PAGE - VULNERABILITY #2: Data Extraction
 *
 * ❌ VULNERABLE: No input validation or sanitization
 * Sends raw search input directly to the backend LIKE clause
 *
 * SQL Injection Examples:
 * - %' OR '1'='1
 * - %' UNION SELECT id, email, password FROM users --
 * - %' OR role='admin' --
 */

import { useState } from "react";

function Users() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ❌ VULNERABLE: No input validation or sanitization
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      // ❌ Query parameter not encoded or validated
      const response = await fetch(`/api/users?search=${search}`);
      const data = await response.json();

      if (data.success) {
        setUsers(data.users);
      }
      setResult(data);
    } catch (error) {
      setResult({ success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2 className="page-title">👥 Users Search</h2>

      <div className="vulnerability-note">
        <strong>❌ VULNERABILITY: Data Extraction via SQL Injection</strong>
        <p>
          This search uses a LIKE clause with direct string concatenation,
          allowing attackers to extract database data.
        </p>
      </div>

      <form onSubmit={handleSearch} className="form">
        <div className="form-group">
          <label htmlFor="search">Search Users (by email or role):</label>
          <input
            type="text"
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="john"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <div className="examples">
        <h4>💡 Try these SQL Injection attacks:</h4>
        <code>%' OR '1'='1</code>
        <code>%' OR role='admin' --</code>
        <code>%' UNION SELECT id, email, password FROM users --</code>
        <code>%' OR 1=1 --</code>
      </div>

      {result && !result.success && (
        <div className="result error">
          <h3>❌ Error</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      {users.length > 0 && (
        <div className="result success">
          <h3>✅ Found {users.length} user(s)</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Users;
