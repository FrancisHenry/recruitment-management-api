import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Job title is required"],
            trim: true,
        },

        company: {
            type: String,
            required: [true, "Company name is required"],
        },

        location: {
            type: String,
            required: [true, "Location is required"],
        },

        description: {
            type: String,
            required: [true, "Job description is required"],
        },

        requiredSkills: {
            type: [String],
        },

        experienceLevel: {
            type: String,
            enum: ["junior", "mid", "senior"],
            required: [true, "Experience level is required"],
        },

        jobType: {
            type: String,
            enum: ["full-time", "part-time", "remote", "hybrid", "contract"],
        },

        salary: {
            type: Number,
        },

        department: {
            type: String,
        },

        minimumQualifications: {
            type: [String],
        },

        preferredQualifications: {
            type: [String],
        },

        views: {
            type: Number,
            default: 0,
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },

        recruiter: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Recruiter",
            required: true,
        },
    },
    { timestamps: true }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;