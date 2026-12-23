import mongoose from "mongoose";
import logger from "../utils/logger.js";
import env from "./env.js";

const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGO_URI;

  await mongoose.connect(env.MONGO_URI);

  logger.info("MongoDB connected successfully", {
    host: mongoose.connection.host,
  });
};

export default connectDB;
