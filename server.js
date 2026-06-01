const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = async () => {
    const mongoose = require('mongoose');
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[DATABASE] MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`[DATABASE ERROR] ${err.message}`);
        process.exit(1);
    }
};

// Load environment config
dotenv.config();

// Initialize express app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Bind routes
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

// Basic health check route
app.get('/health', (req, res) => {
    res.status(200).json({ success: true, message: 'Portfolio API Server is online and active.' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(`[SERVER ERROR] ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// Connect database and run listener
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`[SERVER] Cyberpunk API online on http://localhost:${PORT}`);
    });
};

startServer();
