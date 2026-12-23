import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import errorMiddleware from "./middleware/errorMiddleware.js";
import notFoundMiddleware from "./middleware/notFoundMiddleware.js";
const app = express();

// Security headers
app.use(helmet());

// Allow frontend communication (we'll restrict origins later)
import env from "./config/env.js";

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);

// Parse incoming JSON requests
app.use(express.json({ limit: "10kb" }));

// Health-check endpoint
app.get("/api/v1/health", (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    status: dbConnected ? "healthy" : "degraded",
    services: {
      api: "running",
      database: dbConnected ? "connected" : "disconnected",
    },
    timestamp: new Date().toISOString(),
  });
});
app.use(notFoundMiddleware);
// Global error handler (must be registered after all routes)
app.use(errorMiddleware);

export default app;
