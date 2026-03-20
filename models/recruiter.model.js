import mongoose from "mongoose";
import bcryptjs from "bcryptjs";

const recruiterSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            trim: true,
            lowercase: true,
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [8, "Password must be at least 8 characters"],
            select: false,
        },

        company: {
            type: String,
            required: [true, "Company name is required"],
        },

        role: {
            type: String,
            default: "recruiter",
        },

        lastLogin: {
            type: Date,
        },
    },
    { timestamps: true }
);

// Hash password before saving
recruiterSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcryptjs.hash(this.password, 12);
});

// Compare password method
recruiterSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcryptjs.compare(candidatePassword, this.password);
};

const Recruiter = mongoose.model("Recruiter", recruiterSchema);

export default Recruiter;