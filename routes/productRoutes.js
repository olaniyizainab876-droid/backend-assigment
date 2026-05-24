const express = require("express");

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controller/productController");

const { verifyToken, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();


router.get("/", verifyToken, getProducts);

router.get("/:id", verifyToken, getProductById);


router.post("/", verifyToken, adminOnly, createProduct);

router.put("/:id", verifyToken, adminOnly, updateProduct);

router.delete("/:id", verifyToken, adminOnly, deleteProduct);

module.exports = router;
