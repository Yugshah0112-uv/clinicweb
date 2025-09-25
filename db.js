const mysql = require("mysql2");
const dotenv = require("dotenv");
dotenv.config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  multipleStatements: true, // allows multiple queries at once
});

// Create database and table if they don't exist
const dbName = process.env.DB_NAME || "appointments_db";

const createDbAndTable = `
CREATE DATABASE IF NOT EXISTS ${dbName};
USE ${dbName};
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

connection.query(createDbAndTable, (err) => {
  if (err) {
    console.error("Error creating database or table:", err);
  } else {
    console.log("Database and table ready!");
  }
});

module.exports = connection;
