const Product = require("../models/productModel");

//Add Product
const addProduct = async (req, res) => {
    try {
        const { name, price, stock } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Product name is required"
            })
        }

        if (price === undefined || price === "" || !Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                message: "Valid price is required"
            });
        }

        if (stock === undefined || stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return res.status(400).json({
                message: "Valid stock is required"
            });
        }

        const product = await Product.create({
            name: name.trim(),
            price: Number(price),
            stock: Number(stock)
        })

        res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
        console.log(error.message)

    }
}


//Get products
const getProduct = async (req, res) => {
    try {
        const search = req.query.search || "";

        const products = await Product.find({
            name: { $regex: search, $options: "i" }
        })

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({ message: error.message });
        console.log(error.message)
    }
}


module.exports = { addProduct, getProduct }