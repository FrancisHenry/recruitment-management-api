import express from "express";
import { register, login, getMe } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

// POST /api/v1/auth/register - Register a new recruiter
router.post("/register", register);

// POST /api/v1/auth/login - Login a recruiter
router.post("/login", login);

// GET /api/v1/auth/me - Get current logged in recruiter
router.get("/me", protect, getMe);

export default router;
