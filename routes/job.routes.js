import express from "express";
import {
    createJob,
    getRecruiterJobs,
    getAllJobs,
    getJobById,
    updateJob,
    deactivateJob,
} from "../controllers/job.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Public routes (no token required)
router.get("/all", getAllJobs);         // GET /api/v1/jobs/all
router.get("/:id", getJobById);         // GET /api/v1/jobs/:id

// Protected routes (token required)
router.use(protect);

router.route("/")
    .post(createJob)                    // POST /api/v1/jobs
    .get(getRecruiterJobs);             // GET /api/v1/jobs

router.patch("/:id", updateJob);        // PATCH /api/v1/jobs/:id
router.patch("/:id/deactivate", deactivateJob); // PATCH /api/v1/jobs/:id/deactivate

export default router;