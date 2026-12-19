const express = require("express");
const { placeOrder, getOrders, cancelOrder, getMyOrders } = require("../controllers/orderController");

const router = express.Router();


const {
    protect,
    authorize
} = require("../middleware/authenticationMiddleware");


router.post("/placeOrder",protect, authorize("user"), placeOrder);
router.get("/getOrders", getOrders);
router.patch("/:id/cancelOrder",protect, authorize("admin"), cancelOrder)
router.get("/myOrders", protect, authorize("user"), getMyOrders);

module.exports = router;