export const errorHandler = (err, req, res, next) => {
    // Get status code
    let statusCode = err.statusCode || 500;
    let message = err.message || "Something went wrong";

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors).map((el) => el.message).join(", ");
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        statusCode = 400;
        const field = Object.keys(err.keyValue)[0];
        message = `${field} already exists`;
    }

    // JWT errors
    if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid token";
    }

    if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Token has expired, please login again";
    }

    // Send error response
    res.status(statusCode).json({
        success: false,
        message,
    });
};