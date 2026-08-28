const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {

        // Authorization header lo
        const authHeader = req.headers.authorization;

        // Token nahi mila
        if (!authHeader) {
            return res.status(401).json({
                message: "Access denied. Token required."
            });
        }

        // Bearer token se actual token nikalo
        const token = authHeader.split(" ")[1];

        // Token verify karo
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // User ki information request mein store karo
        req.user = decoded;

        // Next route par jao
        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token"
        });

    }
};

module.exports = authMiddleware;