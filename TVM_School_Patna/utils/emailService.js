//emailService.js

import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Debug
console.log("📧 EMAIL_USER:", process.env.EMAIL_USER);
console.log(
  "🔑 EMAIL_PASS:",
  process.env.EMAIL_PASS ? "Loaded ✅" : "Not Loaded ❌"
);

// Gmail Transporter
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify Email Configuration
transporter.verify((error, success) => {
  if (error) {
    console.log("❌ Email Error:", error.message);
  } else {
    console.log("✅ Email Server Ready");
  }
});

// Generate OTP
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP Email
export const sendOTPEmail = async (email, otp, name) => {
  try {
    const mailOptions = {
      from: `"TVM School Patna" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Password Reset OTP - TVM School Management System",
      html: `
        <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto;">
          
          <div style="background:#667eea; color:white; padding:20px; text-align:center;">
            <h2>🏫 TVM School Patna</h2>
            <p>Password Reset Request</p>
          </div>

          <div style="padding:20px; border:1px solid #ddd;">
            <p>Hello <strong>${name}</strong>,</p>

            <p>You requested a password reset for your account.</p>

            <div style="background:#f4f4f4; padding:20px; text-align:center; border-radius:10px;">
              <h3>Your OTP</h3>
              <h1 style="color:#667eea; letter-spacing:5px;">
                ${otp}
              </h1>
              <p>This OTP is valid for 5 minutes.</p>
            </div>

            <p>If you didn't request this password reset, please ignore this email.</p>

            <hr>

            <p style="text-align:center; color:gray;">
              TVM School Management System
            </p>
          </div>

        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("✅ OTP Email Sent Successfully");
    console.log("📨 Message ID:", info.messageId);

    return true;

  } catch (error) {
    console.error("❌ Mail Send Error:", error);
    throw new Error("Failed to send OTP email");
  }
};