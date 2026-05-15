CREATE DATABASE IF NOT EXISTS sales_analysis;
USE sales_analysis;

CREATE TABLE IF NOT EXISTS sales (
    sale_id INT PRIMARY KEY,
    product_name VARCHAR(100),
    category VARCHAR(50),
    region VARCHAR(50),
    customer_name VARCHAR(100),
    quantity INT,
    price FLOAT,
    total_amount FLOAT,
    sale_date DATE
);

INSERT INTO sales VALUES
(1, 'Laptop', 'Electronics', 'South', 'Ravi', 2, 50000, 100000, '2026-01-10'),
(2, 'Mobile', 'Electronics', 'North', 'Sita', 3, 20000, 60000, '2026-01-12'),
(3, 'Shoes', 'Fashion', 'East', 'Arjun', 5, 1500, 7500, '2026-01-15');

-- Total Sales
SELECT SUM(total_amount) AS total_sales
FROM sales;

-- Region-wise Sales
SELECT region, SUM(total_amount) AS sales
FROM sales
GROUP BY region;

-- Top Selling Products
SELECT product_name, SUM(quantity) AS total_quantity
FROM sales
GROUP BY product_name
ORDER BY total_quantity DESC;

-- Monthly Sales
SELECT MONTH(sale_date) AS month,
       SUM(total_amount) AS monthly_sales
FROM sales
GROUP BY MONTH(sale_date);
