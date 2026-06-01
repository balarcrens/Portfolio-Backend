const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[DATABASE] MongoDB connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[DATABASE ERROR] Connection failed: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
