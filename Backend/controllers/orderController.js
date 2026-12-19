const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const mongoose = require("mongoose");


//Place Order
const placeOrder = async (req, res) => {
    let product;

    try {
        const { productId, quantity } = req.body;

        const userId = req.user.id;

        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be a positive number"
            });
        }

        product = await Product.findOneAndUpdate(
            {
                _id: productId,
                stock: { $gte: quantity }
            },
            {
                $inc: { stock: -quantity }
            },
            { returnDocument: "after" }
        );

        if (!product) {
            const exists = await Product.findById(productId);

            if (!exists) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            return res.status(400).json({
                message: "Insufficient stock"
            });
        }

        const totalAmount = product.price * quantity;

        const order = await Order.create({
            userId,
            productId,
            quantity,
            totalAmount
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {

        if (product) {
            await Product.findByIdAndUpdate(product._id, {
                $inc: { stock: quantity }
            });
        }

        console.log(error.message);

        res.status(500).json({
            message: error.message
        });
    }
};



// Get Order History
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("productId", "name price")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Cancel Order
const cancelOrder = async (req, res) => {
    try {
        const order = await Order.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "PLACED"
            },
            {
                status: "CANCELLED"
            },
            { new: true }
        );

        if (!order) {
            return res.status(400).json({
                message: "Order not found or already cancelled"
            });
        }

        await Product.findByIdAndUpdate(order.productId, {
            $inc: { stock: order.quantity }
        });

        res.status(200).json({
            message: "Order cancelled and stock restored",
            order
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//Get My orders
const getMyOrders = async (req, res) => {
    try {
        const userId = req.user.id;

        const orders = await Order.find({ userId })
            .populate("productId", "name price")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Your orders fetched successfully",
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    placeOrder,
    getOrders,
    cancelOrder,
    getMyOrders
};

