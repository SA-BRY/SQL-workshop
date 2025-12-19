-- ⚠️ SQL INJECTION LAB - Seed Data
-- This is sample data for the educational security lab

\c sql_injection_lab;

-- Clear existing data
TRUNCATE TABLE orders, users, products RESTART IDENTITY CASCADE;

-- Insert users
-- Note: In a real app, passwords would be hashed. Here they're plain text for demo purposes.
INSERT INTO users (email, password, role) VALUES
    ('admin@example.com', 'admin123', 'admin'),
    ('john@example.com', 'password123', 'user'),
    ('jane@example.com', 'securepass', 'user'),
    ('bob@example.com', 'bob456', 'user'),
    ('alice@example.com', 'alice789', 'moderator');

-- Insert products
INSERT INTO products (name, price) VALUES
    ('Laptop', 999.99),
    ('Smartphone', 699.99),
    ('Headphones', 149.99),
    ('Keyboard', 79.99),
    ('Mouse', 49.99),
    ('Monitor', 299.99),
    ('Webcam', 89.99),
    ('USB Cable', 9.99);

-- Insert orders
INSERT INTO orders (user_id, total) VALUES
    (2, 999.99),   -- John bought a Laptop
    (3, 699.99),   -- Jane bought a Smartphone
    (2, 149.99),   -- John bought Headphones
    (4, 379.98),   -- Bob bought Keyboard + Monitor
    (3, 59.98);    -- Jane bought Mouse + USB Cable

-- Display inserted data
SELECT 'Users:' as table_name;
SELECT * FROM users;

SELECT 'Products:' as table_name;
SELECT * FROM products;

SELECT 'Orders:' as table_name;
SELECT * FROM orders;

