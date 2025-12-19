/**
 * PRODUCTS PAGE - VULNERABILITY #3: Numeric SQL Injection
 *
 * ❌ VULNERABLE: No input validation or sanitization
 * Sends raw numeric input directly to SQL WHERE clause
 *
 * SQL Injection Examples:
 * - min: 0 OR 1=1 --
 * - max: 0 UNION SELECT id, email, password FROM users --
 * - min: 0 OR 1=1; DROP TABLE products; --
 */

import { useState } from "react";

function Products() {
  const [min, setMin] = useState("0");
  const [max, setMax] = useState("1000");
  const [products, setProducts] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ❌ VULNERABLE: No input validation or sanitization
  const handleFilter = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      // ❌ Query parameters not validated or encoded
      const response = await fetch(`/api/products?min=${min}&max=${max}`);
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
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
      <h2 className="page-title">🛒 Products Filter</h2>

      <div className="vulnerability-note">
        <strong>❌ VULNERABILITY: Numeric SQL Injection</strong>
        <p>
          This filter uses numeric values directly in SQL comparisons without
          validation or parameterization.
        </p>
      </div>

      <form onSubmit={handleFilter} className="form">
        <div className="input-row">
          <div className="form-group">
            <label htmlFor="min">Min Price:</label>
            <input
              type="text"
              id="min"
              value={min}
              onChange={(e) => setMin(e.target.value)}
              placeholder="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="max">Max Price:</label>
            <input
              type="text"
              id="max"
              value={max}
              onChange={(e) => setMax(e.target.value)}
              placeholder="1000"
            />
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Filtering..." : "Filter Products"}
        </button>
      </form>

      <div className="examples">
        <h4>💡 Try these SQL Injection attacks:</h4>
        <code>Min: 0 OR 1=1 --</code>
        <code>Max: 0 UNION SELECT id, email, password FROM users --</code>
        <code>Min: 0 OR 1=1</code>
        <code>Max: 999999 OR '1'='1</code>
      </div>

      {result && !result.success && (
        <div className="result error">
          <h3>❌ Error</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      {products.length > 0 && (
        <div className="result success">
          <h3>✅ Found {products.length} product(s)</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>${parseFloat(product.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Products;
