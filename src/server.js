import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.route.js";
import inventoryRoutes from "./routes/inventory.route.js";
import productRoutes from "./routes/product.route.js";
import cartRoutes from "./routes/cart.route.js";
import invoiceRoutes from "./routes/invoice.route.js";
import statisticsRoutes from "./routes/statistics.route.js";

// Setup __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// load .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// static files
app.use("/uploads", express.static(path.join(process.cwd(), "/uploads")));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/inventories", inventoryRoutes); // Inventory management routes
app.use("/api/products", productRoutes); // Product management routes
app.use("/api/carts", cartRoutes); // Cart management routes
app.use("/api/invoices", invoiceRoutes); // Invoice management routes
app.use("/api/statistics", statisticsRoutes); // Statistics routes

app.listen(PORT, () => {
  console.log(`✅Server is running on http://localhost:${PORT}`);
});
