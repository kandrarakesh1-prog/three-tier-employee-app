require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect((error) => {
    if (error) {
        console.error("Database connection failed:", error.message);
        return;
    }

    console.log("Connected to MySQL database");
});

app.get("/", (req, res) => {
    res.send("Employee Management Backend is Running!");
});

app.get("/api/employees", (req, res) => {
    const sql = "SELECT * FROM employees";

    db.query(sql, (error, results) => {
        if (error) {
            console.error("Failed to fetch employees:", error.message);

            return res.status(500).json({
                message: "Failed to fetch employees"
            });
        }

        res.json(results);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});