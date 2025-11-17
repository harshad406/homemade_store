import express from "express";
import { admin, auth } from "../middleware/authMiddleware.js";
import {
  addProduct,
  deleteProduct,
  getAdminProducts,
  getAdminOrders,
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/add-product", auth, admin, addProduct);
router.delete("/product/:id", auth, admin, deleteProduct);
router.get("/products", auth, admin, getAdminProducts);
router.get("/orders", auth, admin, getAdminOrders);

export default router;
