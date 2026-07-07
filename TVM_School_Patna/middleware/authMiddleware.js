import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";

// Protect routes (login required)
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (decoded.role === "admin") {
        req.user = await Admin.findById(decoded.id).select("-password");
      } else if (decoded.role === "student") {
        req.user = await Student.findById(decoded.id).select("-password");
      } else if (decoded.role === "teacher") {
        req.user = await Teacher.findById(decoded.id).select("-password");
      }

      if (!req.user) {
        return res.status(401).json({
          message: "User not found",
        });
      }

      req.user.role = decoded.role;

      return next();
    } catch (error) {
      return res.status(401).json({
        message: "Not authorized, token failed",
      });
    }
  }

  return res.status(401).json({
    message: "Not authorized, no token",
  });
};

// Optional authentication
export const optionalAuth = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (decoded.role === "admin") {
        req.user = await Admin.findById(decoded.id).select("-password");
      } else if (decoded.role === "student") {
        req.user = await Student.findById(decoded.id).select("-password");
      } else if (decoded.role === "teacher") {
        req.user = await Teacher.findById(decoded.id).select("-password");
      }

      if (req.user) {
        req.user.role = decoded.role;
      }
    } catch (error) {
      req.user = null;
    }
  }

  next();
};

// Admin only middleware
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }

  return res.status(403).json({
    message: "Admin access required",
  });
};

// Aliases for old code compatibility
export const isAuthenticated = protect;
export const isAdmin = adminOnly;