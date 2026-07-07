
// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const teacherSchema = new mongoose.Schema({
//     uniqueId: {
//         type: String,
//         unique: true,
//         required: true
//     },

//     name: {
//         type: String,
//         required: true
//     },

//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },

//     phone: String,

//     password: {
//         type: String,
//         required: true
//     },

//     // Admin ke liye visible password
//     plainPassword: {
//         type: String
//     },

//     subject: String,
//     qualification: String,
//     experience: String,
//     classTeacherOf: String,

//     role: {
//         type: String,
//         default: "teacher"
//     },

//     salary: {
//         type: Number,
//         default: 0
//     },

//     createdAt: {
//         type: Date,
//         default: Date.now
//     }
// });

// teacherSchema.methods.comparePassword = async function(password) {
//     return await bcrypt.compare(password, this.password);
// };

// export default mongoose.model("Teacher", teacherSchema);

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const teacherSchema = new mongoose.Schema({
    uniqueId: { type: String, unique: true, required: true },

    // Personal Information
    name: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    subjects: [{ type: String, required: true }], // Array of subjects
    qualification: { type: String, required: true },
    experience: { type: Number, default: 0 }, // Years of experience
    
    dateOfBirth: { type: Date, required: true },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        default: "Male"
    },

    // Contact Information
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    alternatePhone: { type: String, default: "" },
    address: { type: String, default: "" },

    // Login Credentials
    password: { type: String, required: true }, // hashed password
    plainPassword: { type: String }, // For admin view only

    // Employment Details
    joiningDate: { type: Date, required: true },
    
    role: {
        type: String,
        default: "teacher"
    },

    isActive: {
        type: Boolean,
        default: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Method to compare password
teacherSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};

export default mongoose.model("Teacher", teacherSchema);