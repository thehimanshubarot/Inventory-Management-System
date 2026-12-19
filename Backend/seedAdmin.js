
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/userModel");

const seedAdmin = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/myDatabase");

        console.log("Database connected");

        const adminName = "Admin";
        const adminEmail = "admin@gmail.com";
        const adminPassword = "Admin@12345";

        const existingAdmin = await User.findOne({
            email: adminEmail
        });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        await User.create({
            name: adminName,
            email: adminEmail,
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully");

    } catch (error) {
        console.log("Seed Error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
