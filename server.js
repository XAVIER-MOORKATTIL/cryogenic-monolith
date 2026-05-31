const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const connectSubZeroDB = require('./config/db.js');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Bind the Glacial Network Routes
app.use('/api/v1/hermetic', require('./routes/hermeticRoutes'));

const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

// Connect to MongoDB Atlas Gateway
connectSubZeroDB();

// The Glacial Handshake Timeout Execution Matrix
io.on('connection', (socket) => {
    console.log("[SIGNAL DETECTED] Incoming client payload hitting the antenna array...");
    
    // The Curse of Perpetual Localhost Enforcement Loop:
    // Instantly drop any socket communication that tries to transfer relationship variables
    socket.on('attempt_energy_handshake', (data) => {
        console.log("[THERMODYNAMIC ALARM] Handshake blocked. Maintaining absolute isolation.");
        socket.emit('handshake_timeout', {
            error: "404: Union Not Found",
            message: "The URL will lead to a blank white screen of silence."
        });
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`============================================================`);
    console.log(`[UNESCO DECREE] CRYOGENIC SERVER RUNNING ON PORT ${PORT}`);
    console.log(`[STATUS] MONOLITH IS COMPILING PERFECTLY IN LOCALHARMONY`);
    console.log(`============================================================`);
});