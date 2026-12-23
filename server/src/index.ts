import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import logger from "./utils/logger.js";

const PORT = Number(process.env.PORT) || 8000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      logger.info("GigPassbook API started", {
        port: PORT,
        environment: process.env.NODE_ENV || "development",
      });
    });

    const shutdown = (signal: string) => {
      logger.info("Shutdown signal received", { signal });

      server.close(() => {
        logger.info("HTTP server closed");
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    logger.error("Server startup failed", {
      error: error instanceof Error ? error.message : "Unknown error",
    });

    process.exit(1);
  }
};

startServer();