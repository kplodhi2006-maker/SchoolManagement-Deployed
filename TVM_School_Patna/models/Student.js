// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const studentSchema = new mongoose.Schema({
//     uniqueId: { type: String, unique: true, required: true },

//     name: { type: String, required: true },
//     fatherName: { type: String, required: true },
//     motherName: { type: String, required: true },
//     dateOfBirth: { type: Date, required: true },

//     email: { type: String, required: true, unique: true },
//     phone: { type: String, default: "" },
//     parentPhone: { type: String, required: true },

//     aadharCard: { type: String, unique: true, sparse: true },

//     password: { type: String, required: true }, // hashed password

//     // Admin view ke liye
//     plainPassword: { type: String },

//     class: { type: String, required: true },
//     section: { type: String, required: true, default: "A" },
//     rollNumber: { type: String, required: true },

//     address: { type: String, default: "" },

//     gender: {
//         type: String,
//         enum: ["Male", "Female", "Other"],
//         default: "Male"
//     },

//     role: {
//         type: String,
//         default: "student"
//     },

//     totalFeesPaid: {
//         type: Number,
//         default: 0
//     },

//     createdAt: {
//         type: Date,
//         default: Date.now
//     }
// });

// studentSchema.methods.comparePassword = async function(password) {
//     return await bcrypt.compare(password, this.password);
// };

// export default mongoose.model("Student", studentSchema);
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Class History Schema
const classHistorySchema = new mongoose.Schema({
    batch: { type: String, default: '' },
    class: { type: String, required: true },
    section: { type: String, required: true },
    rollNumber: { type: String },
    promotedOn: { type: Date, default: Date.now },
    promotedBy: { type: String, default: 'Admin' },
    reason: { type: String }
});

const studentSchema = new mongoose.Schema({
    uniqueId: { type: String, unique: true, required: true },

    name: { type: String, required: true },
    fatherName: { type: String, required: true },
    motherName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },

    email: { type: String, required: true, unique: true },
    phone: { type: String, default: "" },
    parentPhone: { type: String, required: true },

    aadharCard: { type: String, unique: true, sparse: true },

    password: { type: String, required: true },
    plainPassword: { type: String },

    class: { type: String, required: true },
    section: { type: String, required: true, default: "A" },
    rollNumber: { type: String, required: true },

    address: { type: String, default: "" },

    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        default: "Male"
    },

    role: {
        type: String,
        default: "student"
    },

    // New fields for student management
    status: {
        type: String,
        enum: ['Active', 'Transferred', 'Dropped', 'Passed Out'],
        default: 'Active'
    },

    batch: { 
        type: String, 
        default: '2026-27' 
    },

    classHistory: [classHistorySchema],

    // TC fields
    tcIssued: { type: Boolean, default: false },
    tcIssuedOn: { type: Date },
    tcReason: { type: String },

    // Leaving fields
    leavingDate: { type: Date },
    leavingReason: { type: String },

    // Passout fields
    passoutYear: { type: String },
    passedOn: { type: Date },

    // Transfer fields
    transferReason: { type: String },
    lastTransferredOn: { type: Date },

    totalFeesPaid: {
        type: Number,
        default: 0
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

studentSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};

export default mongoose.model("Student", studentSchema);