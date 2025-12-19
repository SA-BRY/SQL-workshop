/**
 * ORDERS PAGE - VULNERABILITY #5: ORDER BY SQL Injection
 *
 * ❌ VULNERABLE: No input validation or sanitization
 * Sends raw sort field directly to SQL ORDER BY clause
 *
 * SQL Injection Examples:
 * - sort: (CASE WHEN (1=1) THEN id ELSE total END)
 * - sort: id; DROP TABLE orders; --
 * - sort: id, (SELECT password FROM users WHERE id=1)
 */

import { useState } from "react";

function Orders() {
  const [sort, setSort] = useState("orders.id");
  const [orders, setOrders] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ❌ VULNERABLE: No input validation or sanitization
  const handleFetch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      // ❌ Query parameter not validated
      const response = await fetch(`/api/orders?sort=${sort}`);
      const data = await response.json();

      if (data.success) {
        setOrders(data.orders);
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
      <h2 className="page-title">📦 Orders List</h2>

      <div className="vulnerability-note">
        <strong>❌ VULNERABILITY: ORDER BY SQL Injection</strong>
        <p>
          This page allows arbitrary SQL in the ORDER BY clause, enabling query
          logic manipulation.
        </p>
      </div>

      <form onSubmit={handleFetch} className="form">
        <div className="form-group">
          <label htmlFor="sort">Sort By:</label>
          <input
            type="text"
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            placeholder="orders.id"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Load Orders"}
        </button>
      </form>

      <div className="examples">
        <h4>💡 Try these SQL Injection attacks:</h4>
        <code>orders.id</code>
        <code>orders.total DESC</code>
        <code>(CASE WHEN (1=1) THEN orders.id ELSE orders.total END)</code>
        <code>orders.id, (SELECT COUNT(*) FROM users)</code>
        <p>
          <small>
            More advanced attacks can extract data using conditional logic
          </small>
        </p>
      </div>

      {result && !result.success && (
        <div className="result error">
          <h3>❌ Error</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      {orders.length > 0 && (
        <div className="result success">
          <h3>✅ Found {orders.length} order(s)</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>User ID</th>
                <th>Email</th>
                <th>Total</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.user_id}</td>
                  <td>{order.email}</td>
                  <td>${parseFloat(order.total).toFixed(2)}</td>
                  <td>{new Date(order.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Orders;
