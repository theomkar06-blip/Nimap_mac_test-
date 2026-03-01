-- Run this script in MySQL to set up the database and tables

CREATE DATABASE IF NOT EXISTS nimap_db;
USE nimap_db;

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Optional: seed some sample data
INSERT INTO categories (name) VALUES ('Electronics'), ('Clothing'), ('Books'), ('Home & Kitchen'), ('Sports');

INSERT INTO products (name, category_id) VALUES
  ('Laptop', 1), ('Smartphone', 1), ('Headphones', 1), ('Tablet', 1),
  ('T-Shirt', 2), ('Jeans', 2), ('Jacket', 2), ('Sneakers', 2),
  ('Novel', 3), ('Textbook', 3), ('Comic Book', 3),
  ('Blender', 4), ('Toaster', 4), ('Knife Set', 4),
  ('Football', 5), ('Cricket Bat', 5), ('Tennis Racket', 5),
  ('Smartwatch', 1), ('Camera', 1), ('Monitor', 1),
  ('Shorts', 2), ('Sandals', 2), ('Hoodie', 2),
  ('Dictionary', 3), ('Cookbook', 3);
