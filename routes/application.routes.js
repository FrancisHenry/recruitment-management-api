import express from "express";
import {
    applyForJob,
    getJobApplicants,
    updateStage,
    searchCandidates,
    getHiringStats,
} from "../controllers/application.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

// I am defining a public route - candidates can apply without logging in
router.post("/apply/:jobId", upload.single("resume"), applyForJob);

// I am protecting all routes below this line - recruiter must be logged in
router.use(protect);

// I am defining a route for the recruiter to view all applicants for a job
router.get("/jobs/:jobId/applicants", getJobApplicants);

// I am defining a route to move a candidate to a different hiring stage
router.patch("/applications/:id/stage", updateStage);

// I am defining a route to search and filter through candidates
router.get("/candidates/search", searchCandidates);

// I am defining a route to view hiring statistics
router.get("/hiring/stats", getHiringStats);

export default router;
