import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import { connectDB, sequelize } from "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

console.log("ENV TEST (from server.js):", process.env.DB_USER);

// DB Connect
connectDB();
sequelize.sync();

// API Routes
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/admin", adminRoutes);
app.use("/payment", paymentRoutes);

app.get("/", (req, res) => res.send("API Running"));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
