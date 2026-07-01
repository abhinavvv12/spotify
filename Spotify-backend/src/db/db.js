const mongoose = require('mongoose');

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI)
    
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("server connected to database");
    } catch(err) {
        console.log('database connection error:', err);
    }
}

module.exports = connectDB;