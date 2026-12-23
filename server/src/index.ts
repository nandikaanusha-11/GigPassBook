import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import logger from "./utils/logger.js";
import env from "./config/env.js";
import mongoose from "mongoose";
const PORT = env.PORT;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      logger.info("GigPassbook API started", {
        port: PORT,
        environment: env.NODE_ENV,
      });
    });

    const shutdown = (signal: string) => {
      logger.info("Shutdown signal received", { signal });

      server.close(async () => {
        try {
          await mongoose.connection.close();
          logger.info("HTTP server and MongoDB connection closed");
          process.exit(0);
        } catch (error) {
          logger.error("Error during server shutdown", { error });
          process.exit(1);
        }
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
