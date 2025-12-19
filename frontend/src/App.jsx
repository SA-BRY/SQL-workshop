/**
 * ⚠️ VULNERABLE APPLICATION
 * No input validation, no sanitization, no security measures
 */

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

function App() {
  return (
    <Router>
      <div className="app">
        <header className="header">
          <h1>⚠️ SQL Injection Lab</h1>
          <p className="warning">
            EDUCATIONAL PURPOSES ONLY - INTENTIONALLY VULNERABLE
          </p>
        </header>

        <nav className="nav">
          <Link to="/" className="nav-link">
            🔓 Login
          </Link>
          <Link to="/users" className="nav-link">
            👥 Users
          </Link>
          <Link to="/products" className="nav-link">
            🛒 Products
          </Link>
          <Link to="/orders" className="nav-link">
            📦 Orders
          </Link>
        </nav>

        <main className="main">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/users" element={<Users />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>
            ⚠️ This application contains intentional SQL injection
            vulnerabilities for training purposes.
          </p>
          <p>
            DO NOT use this code in production. DO NOT expose to the internet.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
