import Application from "../models/application.model.js";
import Job from "../models/job.model.js";

// To Submit a job application
export const applyForJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;
        const { name, email, phone, experience, coverLetter } = req.body;
        const resume = req.file ? req.file.path : null;

        // For Validate required fields
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Please provide name and email",
            });
        }

        // To Check if resume was uploaded
        if (!resume) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume",
            });
        }

        // To Check if job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        // To Check if already applied
        const existingApplication = await Application.findOne({
            email,
            job: jobId,
        });

        if (existingApplication) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job",
            });
        }

        // Create application
        const application = await Application.create({
            name,
            email,
            phone,
            resume,
            experience: experience || 0,
            coverLetter,
            job: jobId,
            recruiter: job.recruiter,
            stage: "applied",
        });

        res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            data: application,
        });

    } catch (error) {
        next(error);
    }
};

// Get all applicants for a specific job
export const getJobApplicants = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        // Check if job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        // Get all applications for this job
        const applications = await Application.find({ job: jobId })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications,
        });

    } catch (error) {
        next(error);
    }
};

// Update candidate stage
export const updateStage = async (req, res, next) => {
    try {
        const { stage } = req.body;

        // Validate stage
        const validStages = ["applied", "shortlisted", "interview", "hired", "rejected"];
        if (!validStages.includes(stage)) {
            return res.status(400).json({
                success: false,
                message: "Invalid stage. Must be one of: applied, shortlisted, interview, hired, rejected",
            });
        }

        // Find and update application
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { stage },
            { new: true }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found",
            });
        }

        res.status(200).json({
            success: true,
            message: `Candidate moved to ${stage} stage`,
            data: application,
        });

    } catch (error) {
        next(error);
    }
};

// Search and filter candidates
export const searchCandidates = async (req, res, next) => {
    try {
        const { stage, search, jobId } = req.query;

        // Build query
        let query = { recruiter: req.user._id };

        // Filter by stage
        if (stage) {
            query.stage = stage;
        }

        // Filter by job
        if (jobId) {
            query.job = jobId;
        }

        // Search by name or email
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ];
        }

        const applications = await Application.find(query)
            .populate("job", "title company location")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications,
        });

    } catch (error) {
        next(error);
    }
};

// Get hiring statistics
export const getHiringStats = async (req, res, next) => {
    try {
        const recruiterId = req.user._id;

        // For Total jobs posted
        const totalJobs = await Job.countDocuments({ recruiter: recruiterId });

        // Total applications received
        const totalApplications = await Application.countDocuments({ recruiter: recruiterId });

        // Applications by stage
        const byStage = await Application.aggregate([
            { $match: { recruiter: recruiterId } },
            { $group: { _id: "$stage", count: { $sum: 1 } } },
        ]);

        // Total hired
        const totalHired = await Application.countDocuments({
            recruiter: recruiterId,
            stage: "hired",
        });

        res.status(200).json({
            success: true,
            data: {
                totalJobs,
                totalApplications,
                totalHired,
                byStage,
            },
        });

    } catch (error) {
        next(error);
    }
};