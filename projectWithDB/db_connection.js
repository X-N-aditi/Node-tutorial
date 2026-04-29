let mysql = require('mysql2');

// creating connection
// let con = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "root"
// });

// con.connect(function(err) {
//     if(err) throw err;
//     console.log("Database connected successfully");
// });

// creating Database
// con.connect(function(err) {
//     if (err) throw err;
//     console.log("Database connected successfully");

//     // creating db query
//     con.query("CREATE DATABASE Blog", function(err, result) {
//         if (err) throw err;
//         console.log("Database created successfully");
//     })
// })



// creating a table 
// let con = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "root",
//     database: "blog"
// });

// con.connect(function(err) {
//     if (err) throw err;
//     console.log("Connected");

//     // creating db query
//     let sql = "CREATE TABLE blog_entry (title VARCHAR(100), snippet VARCHAR(2500))";
//     con.query(sql, function(err, result) {
//         if (err) throw err;
//         console.log("Table created successfully");
//     });
// });



// update a table
let con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "blog"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected");

    // creating db query
    let sql = "ALTER TABLE blog_entry ADD COLUMN id INT AUTO_INCREMENT PRIMARY KEY";
    con.query(sql, function(err, result) {
        if (err) throw err;
        console.log("Table altered successfully");
    });
});

