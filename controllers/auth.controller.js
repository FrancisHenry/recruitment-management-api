import Recruiter from "../models/recruiter.model.js";
import generateToken from "../utils/generateToken.js";

// Register a new recruiter
export const register = async (req, res, next) => {
    try {
        // Get fields from request body
        const { name, email, password, company } = req.body;

        // Validate required fields
        if (!name || !email || !password || !company) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email, password and company",
            });
        }

        // Check if recruiter already exists
        const existingRecruiter = await Recruiter.findOne({ email });
        if (existingRecruiter) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Create new recruiter
        const recruiter = await Recruiter.create({
            name,
            email,
            password,
            company,
            lastLogin: new Date(),
        });

        // Generate token
        const token = generateToken(recruiter._id, recruiter.role);

        // Send response
        res.status(201).json({
            success: true,
            message: "Recruiter registered successfully",
            token,
            data: {
                id: recruiter._id,
                name: recruiter.name,
                email: recruiter.email,
                company: recruiter.company,
                role: recruiter.role,
            },
        });

    } catch (error) {
        next(error);
    }
};

// Login recruiter
export const login = async (req, res, next) => {
    try {
        // Get fields from request body
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        // Find recruiter by email (include password this time)
        const recruiter = await Recruiter.findOne({ email }).select("+password");

        // Check if recruiter exists and password is correct
        if (!recruiter || !(await recruiter.comparePassword(password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Update last login
        recruiter.lastLogin = new Date();
        await recruiter.save();

        // Generate token
        const token = generateToken(recruiter._id, recruiter.role);

        // Send response
        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            token,
            data: {
                id: recruiter._id,
                name: recruiter.name,
                email: recruiter.email,
                company: recruiter.company,
                role: recruiter.role,
            },
        });

    } catch (error) {
        next(error);
    }
};

// Get current logged in recruiter
export const getMe = async (req, res, next) => {
    try {
        const recruiter = await Recruiter.findById(req.user._id);

        res.status(200).json({
            success: true,
            data: recruiter,
        });

    } catch (error) {
        next(error);
    }
};