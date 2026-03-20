import Job from "../models/job.model.js";
import Application from "../models/application.model.js";

// Create a new job
export const createJob = async (req, res, next) => {
    try {
        const {
            title, description, location, requiredSkills,
            experienceLevel, jobType, salary, department,
            minimumQualifications, preferredQualifications
        } = req.body;

        // Validate required fields
        if (!title || !description || !location || !experienceLevel) {
            return res.status(400).json({
                success: false,
                message: "Please provide title, description, location and experience level",
            });
        }

        // Create job
        const job = await Job.create({
            title,
            description,
            location,
            requiredSkills,
            experienceLevel,
            jobType,
            salary,
            department,
            minimumQualifications,
            preferredQualifications,
            company: req.user.company,
            recruiter: req.user._id,
        });

        res.status(201).json({
            success: true,
            message: "Job created successfully",
            data: job,
        });

    } catch (error) {
        next(error);
    }
};

// Get all jobs posted by logged in recruiter
export const getRecruiterJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find({
            recruiter: req.user._id
        }).sort({ createdAt: -1 });

        // Add applicants count to each job
        const jobsWithCount = await Promise.all(
            jobs.map(async (job) => {
                const applicantsCount = await Application.countDocuments({ job: job._id });
                return {
                    ...job.toObject(),
                    applicantsCount,
                };
            })
        );

        res.status(200).json({
            success: true,
            count: jobsWithCount.length,
            data: jobsWithCount,
        });

    } catch (error) {
        next(error);
    }
};

// Get all active jobs (public)
export const getAllJobs = async (req, res, next) => {
    try {
        const { search, jobType, location, sort } = req.query;

        let query = { status: "active" };

        // Search by title, skill, location or company
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { requiredSkills: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
            ];
        }

        // Filter by job type
        if (jobType) {
            query.jobType = jobType;
        }

        // Filter by location
        if (location) {
            query.location = { $regex: location, $options: "i" };
        }

        // Sort by newest or popular
        let sortOption = { createdAt: -1 };
        if (sort === "popular") {
            sortOption = { views: -1 };
        }

        const jobs = await Job.find(query).sort(sortOption);

        // Add applicants count to each job
        const jobsWithCount = await Promise.all(
            jobs.map(async (job) => {
                const applicantsCount = await Application.countDocuments({ job: job._id });
                return {
                    ...job.toObject(),
                    applicantsCount,
                };
            })
        );

        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobsWithCount,
        });

    } catch (error) {
        next(error);
    }
};

// Get single job by ID
export const getJobById = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        );

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        // Get applicants count
        const applicantsCount = await Application.countDocuments({ job: job._id });

        res.status(200).json({
            success: true,
            data: {
                ...job.toObject(),
                applicantsCount,
            },
        });

    } catch (error) {
        next(error);
    }
};

// Update a job
export const updateJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Job updated successfully",
            data: job,
        });

    } catch (error) {
        next(error);
    }
};

// Deactivate a job
export const deactivateJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            { status: "inactive" },
            { new: true }
        );

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Job deactivated successfully",
            data: job,
        });

    } catch (error) {
        next(error);
    }
};