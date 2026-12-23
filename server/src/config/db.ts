import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  await mongoose.connect(mongoURI);

  logger.info("MongoDB connected successfully", {
    host: mongoose.connection.host,
  });
};

export default connectDB;