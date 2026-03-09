import express from "express";
import cors from "cors";
import "dotenv/config";

import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/Cloudinary.js";

import UserRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import ReservationRouter from "./routes/reservationRoute.js";

const app = express();
const port = process.env.PORT || 4000;

/* ======================
   DATABASE CONNECTIONS
====================== */

connectDB();
connectCloudinary();

/* ======================
   MIDDLEWARES
====================== */

// ✅ FIXED CORS CONFIG (IMPORTANT)
app.use(
  cors({
    origin: "http://localhost:5173", // React Vite frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Debug middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

/* ======================
   ROUTES
====================== */

app.use("/api/user", UserRouter);
app.use("/api/product", productRouter);
app.use("/api/reservation", ReservationRouter);

// Test route
app.get("/", (req, res) => {
  res.send("API Working ✅");
});

/* ======================
   GLOBAL ERROR HANDLER
====================== */

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

/* ======================
   SERVER START
====================== */

app.listen(port, () => {
  console.log(`🚀 Server started on port ${port}`);
});



