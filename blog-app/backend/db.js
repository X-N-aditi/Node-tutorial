// define mysql 
const mysql = require('mysql2');
require('dotenv').config();

// create connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

// connecting
db.connect((err) => {
    if(err) throw err;
    console.log("database connected successfully");

    // creating table in blog database
    // let sql = `Create Table users (
    //             id INT AUTO_INCREMENT PRIMARY KEY,
    //             name VARCHAR(50), 
    //             email VARCHAR(50) unique, 
    //             password VARCHAR(25))`;
    // db.query(sql, function(err, result) {
    //     if (err) throw err;
    //     console.log("users table created successfully");
    // });
});

module.exports = db;