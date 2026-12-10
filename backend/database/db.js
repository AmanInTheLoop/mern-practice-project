import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("MongoDB Connected Successfully...");
  } catch (error) {
    console.log("connection failed", error.message);
  }
};
