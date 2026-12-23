import type { ErrorRequestHandler } from "express";
import AppError from "../utils/AppError.js";
import logger from "../utils/logger.js";

const errorMiddleware: ErrorRequestHandler = (
  err,
  _req,
  res,
  _next
) => {
  const error =
    err instanceof AppError
      ? err
      : new AppError("Internal server error", 500);

  logger.error("API request failed", {
    message: err.message,
    statusCode: error.statusCode,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });

  res.status(error.statusCode).json({
    success: false,
    status: error.status,
    message: error.message,
  });
};

export default errorMiddleware;