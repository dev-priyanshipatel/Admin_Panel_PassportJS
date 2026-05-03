const mongoose = require('mongoose');

const db = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("database Connected...");
    } catch (error) {
        console.log('db not connected...', err);
    }
}

module.exports = db;