// define express 
const express = require('express');

// define cors for frontend
const cors = require('cors');
require("dotenv").config();

// db import 
const db = require("./db");

const authRoutes = require("./routes/authRoutes");

// define app
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", authRoutes);

// define port
const PORT = process.env.PORT || 5000;

// define get route to access server 
app.get('/', (req, res) => {
    res.send("Backend is running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



