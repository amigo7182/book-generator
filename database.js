const mysql = require("mysql2");
require("dotenv").config();

// Create a database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: 25060, // ✅ Set to 25060 (your specific database port)
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

// Connect to database
db.connect((err) => {
  if (err) {
    console.error("❌ Database Connection Error:", err);
    process.exit(1);
  } else {
    console.log("✅ Connected to MySQL Database on Port 25060");
  }
});

// Export the database connection
module.exports = db;
