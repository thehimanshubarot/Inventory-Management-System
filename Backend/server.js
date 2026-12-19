const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") }); 
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const db = require("../Backend/db");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

const startServer = async () => {
    await db();
    app.listen(process.env.PORT, () => {
        console.log(`Server running on ${process.env.PORT}`)
    })
}

startServer();