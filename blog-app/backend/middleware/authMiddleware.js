const checkLogin = (req, res, next) => {
    const isLoggedIn = true;

    if (!isLoggedIn) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    next();
};

module.exports = checkLogin;