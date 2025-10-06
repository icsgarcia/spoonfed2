import express from "express";
import cors from "cors";
import authRouter from "./routes/authRoute.js";
import recipeRouter from "./routes/recipeRoute.js";
import config from "./configs/config.js";
import connectDB from "./configs/db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRouter);
app.use("/recipes", recipeRouter);

const startServer = async () => {
    try {
        await connectDB();
        app.listen(config.port, () => {
            console.log(`Server is running on port: ${config.port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
    }
};

startServer();
