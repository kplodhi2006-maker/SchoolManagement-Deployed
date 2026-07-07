import jwt from "jsonwebtoken";

import Admin from "../models/Admin.js";
import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";

// ================= AUTH MIDDLEWARE =================
export const protect = async (req, res, next) => {
    let token;

    try {

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "No token provided"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // ===== ADMIN =====
        if (decoded.role === "admin") {

            req.user = await Admin.findById(decoded.id)
                .select("-password");
        }

        // ===== STUDENT =====
        else if (decoded.role === "student") {

            req.user = await Student.findById(decoded.id)
                .select("-password");
        }

        // ===== TEACHER =====
        else if (decoded.role === "teacher") {

            req.user = await Teacher.findById(decoded.id)
                .select("-password");
        }

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        req.user.role = decoded.role;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });
    }
};

// ================= OPTIONAL AUTH =================
export const optionalAuth = async (req, res, next) => {

    try {

        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            req.user = null;
            return next();
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (decoded.role === "admin") {
            req.user = await Admin.findById(decoded.id)
                .select("-password");
        }

        else if (decoded.role === "student") {
            req.user = await Student.findById(decoded.id)
                .select("-password");
        }

        else if (decoded.role === "teacher") {
            req.user = await Teacher.findById(decoded.id)
                .select("-password");
        }

        if (req.user) {
            req.user.role = decoded.role;
        }

        next();

    } catch (error) {
        req.user = null;
        next();
    }
};

// ================= ADMIN ONLY =================
export const adminOnly = (req, res, next) => {

    if (
        req.user &&
        req.user.role === "admin"
    ) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: "Admin access required"
    });
};

// ================= STUDENT ONLY =================
export const studentOnly = (req, res, next) => {

    if (
        req.user &&
        req.user.role === "student"
    ) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: "Student access required"
    });
};

// ================= TEACHER ONLY =================
export const teacherOnly = (req, res, next) => {

    if (
        req.user &&
        req.user.role === "teacher"
    ) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: "Teacher access required"
    });
};

// Old code compatibility
export const isAuthenticated = protect;
export const isAdmin = adminOnly;