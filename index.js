// I am importing all the necessary modules to run this server
import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/connectDB.js";
import authRoutes from "./routes/auth.routes.js";
import jobRoutes from "./routes/job.routes.js";
import applicationRoutes from "./routes/application.routes.js";
import { errorHandler } from "./middlewares/error.handler.js";

// I am loading my environment variables from the .env file
dotenv.config();

// I am initializing my express application
const app = express();

const PORT = process.env.PORT || 3000;

// I am setting up my middlewares to handle requests properly
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cors());

// This is my welcome route to confirm the API is running
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Recruitment Management API!",
    });
});

// I am registering all my route handlers here
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/jobs", jobRoutes);
app.use("/api/v1", applicationRoutes);

// I am using a centralized error handler to catch all errors
app.use(errorHandler);

// I am starting the server and connecting to the database
app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});