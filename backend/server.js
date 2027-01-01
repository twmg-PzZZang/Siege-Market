require('dotenv').config();
const mysql = require('mysql2');
const express = require('express');
const cors = require('cors');

// Create Express application
const app = express();
// Connect to MySQL database
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'siegepassword',
    database: process.env.DB_NAME || 'siege_market',
    port: 3306,
    allowPublicKeyRetrieval: true
});


// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('Siege Market API is running!');
});
// Test database connection
app.get('/db-test', (req, res) => {

    db.query('SELECT 1 + 1 AS result', (err, results) => {

        if (err) {
            console.error('Database connection failed:', err);
            return res.status(500).send('Database connection failed');
        }

        res.send('Database connected successfully! Result: ' + results[0].result);

    });

});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});