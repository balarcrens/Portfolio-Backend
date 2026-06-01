const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract token from Bearer prefix
            token = req.headers.authorization.split(' ')[1];

            // Verify JWT token signature
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch user from DB and attach to request context (excluding password)
            req.admin = await Admin.findById(decoded.id).select('-password');

            if (!req.admin) {
                return res.status(401).json({ success: false, message: 'Not authorized, admin account not found' });
            }

            next();
        } catch (error) {
            console.error(`[AUTH MIDDLEWARE ERROR] JWT verification failed: ${error.message}`);
            return res.status(401).json({ success: false, message: 'Not authorized, token signature invalid' });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized, secure token missing' });
    }
};

module.exports = { protect };
