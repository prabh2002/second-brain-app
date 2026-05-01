import mongoose from "mongoose";
import { MONGO_URL } from "./config.js";

export const connectDB = async () => {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB Connected");
}