import express from "express";
import { upload } from "../middlewares/upload.js";
import { verifyToken } from "../middlewares/verifyToken.js";

import { getAllProducts, getProductByInventoryId, getProductById, createProduct, updateProduct, deleteProduct } from "../controllers/product.controller.js";

const router = express.Router();

// Public routes or endpoints
// Protected routes (require authentication)
router.get("/", getAllProducts);
router.get("/inventories/:id", getProductByInventoryId);
router.get("/:id", getProductById);
router.post("/", verifyToken, upload.single("image"), createProduct);
router.put("/:id", verifyToken, upload.single("image"), updateProduct);
router.delete("/:id", verifyToken, deleteProduct);

export default router;
