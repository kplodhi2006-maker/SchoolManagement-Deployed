
//authRoutes

import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import OTP from "../models/OTP.js";
import { sendOTPEmail } from "../utils/emailService.js";

const router = express.Router();

// Login Route
router.post("/login", async (req, res) => {
  try {
    const { uniqueId, password, role } = req.body;
    
    let UserModel;
    if (role === "admin") UserModel = Admin;
    else if (role === "student") UserModel = Student;
    else if (role === "teacher") UserModel = Teacher;
    else return res.status(400).json({ message: "Invalid role" });
    
    const user = await UserModel.findOne({ uniqueId });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    
    const token = jwt.sign(
      { id: user._id, role: user.role, uniqueId: user.uniqueId },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        uniqueId: user.uniqueId,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Forgot Password - Send OTP
router.post("/forgot-password", async (req, res) => {
  try {
    const { email, uniqueId, role } = req.body;
    
    let UserModel;
    if (role === "admin") UserModel = Admin;
    else if (role === "student") UserModel = Student;
    else if (role === "teacher") UserModel = Teacher;
    else return res.status(400).json({ message: "Invalid role" });
    
    const user = await UserModel.findOne({ email, uniqueId });
    if (!user) {
      return res.status(404).json({ message: "User not found with these credentials" });
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    await OTP.deleteMany({ email, uniqueId, role });
    await OTP.create({ email, uniqueId, role, otp });
    
    await sendOTPEmail(email, otp, user.name);
    
    res.json({ 
      message: "OTP sent successfully",
      otp: process.env.NODE_ENV === "development" ? otp : undefined
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reset Password
router.post("/reset-password", async (req, res) => {
  try {
    const { email, uniqueId, role, otp, newPassword } = req.body;
    
    const otpRecord = await OTP.findOne({ email, uniqueId, role, otp });
    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }
    
    let UserModel;
    if (role === "admin") UserModel = Admin;
    else if (role === "student") UserModel = Student;
    else if (role === "teacher") UserModel = Teacher;
    else return res.status(400).json({ message: "Invalid role" });
    
    const user = await UserModel.findOne({ email, uniqueId });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();
    
    await OTP.deleteMany({ email, uniqueId, role });
    
    res.json({ message: "Password reset successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


