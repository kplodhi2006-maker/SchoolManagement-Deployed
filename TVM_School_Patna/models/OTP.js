// //OTP.js

// import mongoose from "mongoose";

// const otpSchema = new mongoose.Schema({
//   email: { type: String, required: true },
//   uniqueId: { type: String, required: true },
//   role: { type: String, required: true },
//   otp: { type: String, required: true },
//   createdAt: { type: Date, default: Date.now, expires: 300 } // Auto delete after 5 minutes
// });

// export default mongoose.model("OTP", otpSchema);

import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  uniqueId: { type: String, required: true },
  role: { type: String, required: true },
  otp: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 300 }
});

export default mongoose.model("OTP", otpSchema);