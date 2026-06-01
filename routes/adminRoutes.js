const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Helper to generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d' // Token valid for 30 days
    });
};

// @desc    Admin login
// @route   POST /api/admin/login
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Please provide both username and password' });
        }

        // Check if admin exists in database
        const admin = await Admin.findOne({ username });
        if (!admin) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Match passwords using bcrypt comparison
        const isMatch = await admin.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Return token and admin info
        res.status(200).json({
            success: true,
            token: generateToken(admin._id),
            admin: {
                id: admin._id,
                username: admin.username
            }
        });
    } catch (error) {
        console.error(`[ADMIN ROUTE ERROR] Login error: ${error.message}`);
        res.status(500).json({ success: false, message: 'Server error during login authentication' });
    }
});

module.exports = router;
