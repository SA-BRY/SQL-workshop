-- ⚠️ SQL INJECTION LAB - Database Schema
-- This database is for educational purposes only

-- Drop existing database if it exists (optional)
-- DROP DATABASE IF EXISTS sql_injection_lab;

-- Create database
CREATE DATABASE sql_injection_lab;

-- Connect to the database
\c sql_injection_lab;

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL
);

-- Products table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL
);

-- Orders table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    total NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes (for demo purposes)
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_orders_user_id ON orders(user_id);

