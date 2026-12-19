const mongoose = require("mongoose");
require("dotenv").config();

const connectDb = async() => {
    try {
        await mongoose.connect(process.env.connectionString);
        console.log("Database connected")
    } catch (error) {
        console.log("Database connection error")
    }
}

module.exports = connectDb;