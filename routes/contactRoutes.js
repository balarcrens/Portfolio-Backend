const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');
const { protect } = require('../middleware/authMiddleware');

// @desc    Submit a contact inquiry form
// @route   POST /api/contact
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'Please complete all required fields' });
        }

        const newMessage = await ContactMessage.create({
            name,
            email,
            message
        });

        res.status(201).json({ success: true, message: 'Message sent successfully', data: newMessage });
    } catch (error) {
        console.error(`[CONTACT ROUTE ERROR] Submission error: ${error.message}`);
        res.status(400).json({ success: false, message: error.message || 'Error processing contact inquiry' });
    }
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private (Secured to Admins)
router.get('/', protect, async (req, res) => {
    try {
        const messages = await ContactMessage.find({}).sort({ createdAt: -1 }); // Sort by newest first
        res.status(200).json({ success: true, count: messages.length, data: messages });
    } catch (error) {
        console.error(`[CONTACT ROUTE ERROR] Messages fetch error: ${error.message}`);
        res.status(500).json({ success: false, message: 'Server error while fetching visitor messages' });
    }
});

// @desc    Delete a contact message
// @route   DELETE /api/contact/:id
// @access  Private (Secured to Admins)
router.delete('/:id', protect, async (req, res) => {
    try {
        const message = await ContactMessage.findById(req.params.id);

        if (!message) {
            return res.status(404).json({ success: false, message: 'Message not found' });
        }

        await ContactMessage.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Message deleted successfully' });
    } catch (error) {
        console.error(`[CONTACT ROUTE ERROR] Message deletion error: ${error.message}`);
        res.status(400).json({ success: false, message: 'Error deleting message' });
    }
});

module.exports = router;
