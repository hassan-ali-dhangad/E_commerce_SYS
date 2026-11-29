import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./src/config/db.js";

// Routes
import authRoutes from "./src/routes/authRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import pageRoutes from "./src/routes/pageRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import roleRoutes from "./src/routes/roleRoutes.js";

dotenv.config();

const app = express();

// =====================================================
// DATABASE
// =====================================================

connectDB();

// =====================================================
// MIDDLEWARE
// =====================================================

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());

// =====================================================
// ROUTES
// =====================================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ShopSphere API is running",
  });
});

// Auth
app.use("/api/auth", authRoutes);

// Categories
app.use("/api/categories", categoryRoutes);

// Pages
app.use("/api/pages", pageRoutes);

// Products
app.use("/api/products", productRoutes);

// Roles
app.use("/api/roles", roleRoutes);

// =====================================================
// ERROR HANDLER
// =====================================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

// =====================================================
// SERVER
// =====================================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});