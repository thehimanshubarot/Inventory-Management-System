const express = require("express");

const router = express.Router();

const { getProduct, addProduct } = require("../controllers/productController");


const {
    protect,
    authorize
} = require("../middleware/authenticationMiddleware");


router.post("/addProducts",protect, authorize("admin"), addProduct);
router.get("/getProducts", getProduct)

module.exports = router;