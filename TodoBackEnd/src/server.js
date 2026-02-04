import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

/* ================= SECURITY ================= */

// HTTP headers
app.use(helmet());

// Rate limiting (basic DDoS protection)
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

// CORS (restricted)
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// Body parser
app.use(express.json({ limit: "10kb" }));

/* ================= ROUTES ================= */

app.use("/api/todos", todoRoutes);

/* ================= ERRORS ================= */

app.use(errorHandler);

/* ================= START ================= */

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🚀 Server running on port ${PORT}`)
  );
});
