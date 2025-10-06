import config from "./config.js";
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(config.mongodb_uri as string);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("Database connection error:", error);
    }
};

mongoose.connection.on("disconnected", () => {
    console.log("MongoDB disconnected!");
});

mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err);
});

process.on("SIGINT", async () => {
    await mongoose.connection.close();
    console.log("MongoDB disconnected through app termination");
    process.exit(0);
});

export default connectDB;
