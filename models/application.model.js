import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        // Candidate's name
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },

        // Candidate's email
        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            lowercase: true,
        },

        // Candidate's phone number
        phone: {
            type: String,
        },

        // Resume/CV file path
        resume: {
            type: String,
        },

        // Years of experience
        experience: {
            type: Number,
            default: 0,
        },

        // Cover letter
        coverLetter: {
            type: String,
        },

        // Job being applied for
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true,
        },

        // Recruiter who posted the job
        recruiter: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Recruiter",
            required: true,
        },

        // Hiring stage
        stage: {
            type: String,
            enum: ["applied", "shortlisted", "interview", "hired", "rejected"],
            default: "applied",
        },

        // Notes added by recruiter
        recruiterNotes: {
            type: String,
        },
    },
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;