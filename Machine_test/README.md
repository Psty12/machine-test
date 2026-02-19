# machine-test
Node.js Machine Test - Category &amp; Product Master with CRUD operations using Express, EJS, MySQL RDBMS with server-side pagination

markdown

Copy code
# Node.js Machine Test

This is a complete Node.js CRUD application for Category and Product management using Express.js, EJS, and MySQL (RDBMS).

---

## Project Overview

This project fulfills the following requirements:

✅ HTML Page - Category Master with CRUD operations  
✅ HTML Page - Product Master with CRUD operations  
✅ Product belongs to a Category  
✅ Product list displays: ProductId, ProductName, CategoryName, CategoryId  
✅ Server-side Pagination (extracts only required records from DB)

---

## Tech Stack
Technology

Purpose

Node.js

Runtime Environment

Express.js

Web Framework

EJS

View Engine (Template Engine)

MySQL

RDBMS Database

HTML/CSS

Frontend

Project Structure

Copy code
machine-test/
├── server.js              # Main server file
├── database.js            # MySQL database connection
├── package.json           # Dependencies
├── .gitignore             # Git ignore file
├── routes/
│   ├── category.js        # Category CRUD routes
│   └── product.js         # Product CRUD routes (with pagination)
├── views/
│   ├── categories/
│   │   ├── index.ejs      # List all categories
│   │   ├── create.ejs     # Add new category
│   │   └── edit.ejs       # Edit category
│   └── products/
│       ├── index.ejs      # List all products (with pagination)
│       ├── create.ejs     # Add new product
│       └── edit.ejs       # Edit product
└── public/
    └── css/
        └── style.css      # Styling
Features
1. Category Master
Create: Add new categories
Read: View all categories
Update: Edit existing categories
Delete: Remove categories
2. Product Master
Create: Add new products (with category selection)
Read: View all products with category details
Update: Edit existing products
Delete: Remove products
3. Pagination (Server-Side)
Page size: 10 records per page
Only fetches required records from database
Example: If page = 9, fetches records 90-100 from DB
Uses SQL LIMIT and OFFSET
Database Schema
Categories Table
sql

Copy code
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Products Table
sql

Copy code
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);
Installation & Setup
Prerequisites
Node.js installed
MySQL installed and running
Step 1: Clone Repository
bash

Copy code
git clone https://github.com/Psty12/machine-test.git
cd machine-test
Step 2: Install Dependencies
bash

Copy code
npm install
Step 3: Create Database
Open MySQL and run:

sql

Copy code
CREATE DATABASE machine_test;
Step 4: Update Database Credentials
Open database.js and update:

javascript

Copy code
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',           // Your MySQL username
    password: 'your_password',  // Your MySQL password
    database: 'machine_test'
});
Step 5: Run the Server
bash

Copy code
node server.js
Step 6: Open Browser
Go to: http://localhost:3000

How to Use
1. Category Master
Click "Category Master" in navigation
Add categories first (needed for products)
You can Edit or Delete categories
2. Product Master
Click "Product Master" in navigation
Add products with category selection
View products with category details
Pagination at bottom of product list
Pagination Logic (Server-Side)
The pagination works as follows:

javascript

Copy code
const PAGE_SIZE = 10;
const page = parseInt(req.query.page) || 1;
const offset = (page - 1) * PAGE_SIZE;

const query = `LIMIT ${PAGE_SIZE} OFFSET ${offset}`;
Example:

Page

SQL Offset

Records Fetched

1

0

1-10

2

10

11-20

9

80

81-90

API Routes
Category Routes
Method

URL

Description

GET

/categories

List all categories

GET

/categories/create

Show create form

POST

/categories/create

Create category

GET

/categories/edit/:id

Show edit form

POST

/categories/edit/:id

Update category

GET

/categories/delete/:id

Delete category

Product Routes
Method

URL

Description

GET

/products

List products (with pagination)

GET

/products?page=1

Products page 1

GET

/products/create

Show create form

POST

/products/create

Create product

GET

/products/edit/:id

Show edit form

POST

/products/edit/:id

Update product

GET

/products/delete/:id

Delete product

Screenshots
(Add your screenshots here)

Troubleshooting
Error: Cannot find module 'mysql2'
bash

Copy code
npm install mysql2
Error: Access denied for user 'root'
→ Check your MySQL password in database.js

Error: Unknown database 'machine_test'
→ Create the database:

sql

Copy code
CREATE DATABASE machine_test;
Error: Port 3000 already in use
→ Change port in server.js:

javascript

Copy code
const PORT = 3001;  // Use different port
Git Commands
Initialize Git
bash

Copy code
git init
Add and Commit
bash

Copy code
git add .
git commit -m "Initial commit"
Push to GitHub
bash

Copy code
git remote add origin https://github.com/Psty12/machine-test.git
git branch -M main
git push -u origin main
Future Updates
bash

Copy code
git add .
git commit -m "Description"
git push
