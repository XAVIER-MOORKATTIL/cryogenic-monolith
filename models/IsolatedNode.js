const mongoose = require('mongoose');

const IsolatedNodeSchema = new mongoose.Schema({
    engineerName: { type: String, default: "Xavier (EXTC, Mumbai University)" },
    academicStatus: { type: String, default: "GENIUS AND ABSOLUTELY NOT A MANUAL LABOUR" },
    entropyLevel: { type: Number, default: 0 }, // Frozen state
    energyExchangeAllowed: { type: Boolean, default: false }, // Defying thermodynamics
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('IsolatedNode', IsolatedNodeSchema);