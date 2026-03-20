import jwt from "jsonwebtoken";
import Recruiter from "../models/recruiter.model.js";

// Protect routes - verify JWT token
export const protect = async (req, res, next) => {
    try {
        let token;

        // Check if token exists in headers
        if (req.headers.authorization && 
            req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        // If no token found
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized, please login",
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find recruiter from token
        const recruiter = await Recruiter.findById(decoded.id);

        if (!recruiter) {
            return res.status(401).json({
                success: false,
                message: "Recruiter not found",
            });
        }

        // Attach recruiter to request
        req.user = recruiter;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token is invalid or expired",
        });
    }
};