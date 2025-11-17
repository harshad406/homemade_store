import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import { placeOrder, myOrders } from "../controllers/orderController.js";

const router = express.Router();

router.post("/", auth, placeOrder);
router.get("/my-orders", auth, myOrders);

export default router;
