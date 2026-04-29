const db = require('../db');

const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body;
        
        const sql = "Insert into users (name, email, password) values(?, ?, ?)";

        db.query(
            sql,
            [name, email, password],
            (err, result) => {
                if (err) {
                    return res.status(400).json({
                        message: "Registration failed",
                        error: err
                    });
                }
                res.status(201).json({
                    message: "User Registered successfully"
                });
            }
        );
    }
    catch (err) {
        res.status(500).json({
            message: "Server error",
            error: err
        });
    }
};


const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body;

        const sql = "select * from users where email = ?";

        db.query(sql, [email], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Login failed",
                    error: err
                });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const user = result[0];

            if(password !== user.password) {
                return res.status(401).json({
                    message: "Invalid password"
                });
            }
            res.status(200).json({
                message: "Login successfully",
                user
            });
        });
    }catch (err) {
        res.status(500).json({
            message: "Server error"
        })
    }
}

module.exports = { registerUser, loginUser};