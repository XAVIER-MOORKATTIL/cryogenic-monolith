const mongoose = require('mongoose');
require('dotenv').config();

const connectSubZeroDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[UNESCO STATUS: RECOGNIZED] Connected to Antarctic Shard: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[CURSE ERROR: MUTUAL INDUCTANCE FAULT] ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectSubZeroDB;